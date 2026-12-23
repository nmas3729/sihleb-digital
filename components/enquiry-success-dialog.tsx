'use client'

import { Dialog } from '@base-ui/react/dialog'
import { Check, X } from 'lucide-react'
import type { RefObject } from 'react'

type EnquirySuccessDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  returnFocusRef: RefObject<HTMLButtonElement | null>
}

export function EnquirySuccessDialog({ open, onOpenChange, returnFocusRef }: EnquirySuccessDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="enquiry-success-backdrop" />
        <Dialog.Popup
          className="enquiry-success-dialog"
          role="dialog"
          aria-modal="true"
          initialFocus
          finalFocus={returnFocusRef}
        >
          <Dialog.Close className="enquiry-success-dismiss" type="button" aria-label="Close confirmation">
            <X size={20} aria-hidden="true" />
          </Dialog.Close>
          <span className="enquiry-success-icon" aria-hidden="true"><Check size={28} strokeWidth={2.5} /></span>
          <Dialog.Title className="enquiry-success-title">Enquiry received successfully!</Dialog.Title>
          <Dialog.Description className="enquiry-success-description">
            Thank you for contacting SihleB Digital Studio. Your enquiry has been received. We&amp;#39;ll review your message and be in touch within one business day.
          </Dialog.Description>
          <Dialog.Close className="enquiry-success-close btn" type="button">Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}