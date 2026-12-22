import { createContactPostHandler } from '@/lib/contact-handler'

export const runtime = 'nodejs'
export const POST = createContactPostHandler()
