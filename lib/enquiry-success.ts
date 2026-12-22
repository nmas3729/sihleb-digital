export function isGenuineEmailDelivery(responseOk: boolean, responseStatus: unknown) {
  return responseOk && responseStatus === 'sent'
}