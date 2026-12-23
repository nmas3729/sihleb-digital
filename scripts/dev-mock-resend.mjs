import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const captureDirectory = join(projectRoot, '.local-mail')
const port = Number(process.env.RESEND_MOCK_PORT ?? 4010)
const maximumRequestBytes = 1024 * 1024

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('RESEND_MOCK_PORT must be a valid TCP port.')
}

async function readJson(request) {
  const chunks = []
  let size = 0

  for await (const chunk of request) {
    size += chunk.length
    if (size > maximumRequestBytes) throw new Error('Request body is too large.')
    chunks.push(chunk)
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify(body))
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url ?? '/', 'http://127.0.0.1').pathname

  if (request.method === 'GET' && pathname === '/health') {
    sendJson(response, 200, { status: 'ok' })
    return
  }

  if (request.method !== 'POST' || pathname !== '/emails') {
    sendJson(response, 404, { message: 'Not found' })
    return
  }

  let payload
  try {
    payload = await readJson(request)
  } catch {
    sendJson(response, 400, { message: 'Expected a valid, bounded JSON request.' })
    return
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    sendJson(response, 400, { message: 'Expected a JSON object.' })
    return
  }

  const filename = `${new Date().toISOString().replaceAll(':', '-')}-${randomUUID()}.json`
  try {
    await mkdir(captureDirectory, { recursive: true, mode: 0o700 })
    await writeFile(join(captureDirectory, filename), `${JSON.stringify(payload, null, 2)}\n`, {
      flag: 'wx',
      mode: 0o600,
    })
  } catch {
    console.error(JSON.stringify({ scope: 'resend-mock', event: 'capture_failed' }))
    sendJson(response, 500, { message: 'The mock could not save the request.' })
    return
  }

  console.info(JSON.stringify({ scope: 'resend-mock', event: 'email_captured', filename }))
  sendJson(response, 200, { id: `local-${randomUUID()}` })
})

server.listen(port, '127.0.0.1', () => {
  console.info(`Local Resend mock listening at http://127.0.0.1:${port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}
