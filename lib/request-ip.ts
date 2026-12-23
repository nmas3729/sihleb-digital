import { isIP } from 'node:net'

export function getVisitorIp(headers: Headers, trustCloudflareProxy = false): string | null {
  if (!trustCloudflareProxy) return null
  const address = headers.get('cf-connecting-ip')?.trim()
  return address && isIP(address) ? address : null
}
