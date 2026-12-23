import { AsyncLocalStorage } from 'node:async_hooks'

type ContactActionTestRuntime = {
  getHeaders?: () => Promise<Headers>
  post?: (request: Request) => Promise<Response>
}

const runtimeStorage = new AsyncLocalStorage<ContactActionTestRuntime>()

export function getContactActionTestRuntime() {
  return runtimeStorage.getStore()
}

export function withContactActionTestRuntime<T>(
  runtime: ContactActionTestRuntime,
  callback: () => Promise<T>,
) {
  return runtimeStorage.run(runtime, callback)
}