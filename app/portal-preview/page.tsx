import type { Metadata } from 'next'
import styles from './portal-preview.module.css'
import { PortalPreview } from '@/components/portal-preview'

export const metadata: Metadata = {
  title: 'Client Support',
  description: 'Get help with website updates, problems and new content. Preview of the upcoming SihleB Digital Studio support service.',
  robots: { index: false, follow: false },
}

export default function PortalPreviewPage() {
  return <div className={styles.previewPage}><PortalPreview /></div>
}
