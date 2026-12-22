import { ImageResponse } from 'next/og'

export const alt = 'SihleB Digital Studio — website design and development for South African businesses'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#061830',
          color: '#FFFFFF',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#0088FF', fontSize: 22, fontWeight: 700, letterSpacing: 5 }}>
          SIHLEB DIGITAL STUDIO
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1000 }}>
          <div style={{ display: 'flex', fontSize: 66, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            Website design and development for South African businesses.
          </div>
          <div style={{ display: 'flex', color: '#0088FF', fontSize: 30, lineHeight: 1.35 }}>
            Based in Gauteng. Serving South Africa remotely.
          </div>
        </div>
        <div style={{ display: 'flex', borderTop: '2px solid #0088FF', paddingTop: 22, fontSize: 21, color: '#FFFFFF' }}>
          Design · Development · E-commerce · Hosting · Support
        </div>
      </div>
    ),
    size,
  )
}
