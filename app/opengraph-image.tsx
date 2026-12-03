import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logoData = await readFile(join(process.cwd(), 'public/images/aa-logo.png'))
  const logoSrc = `data:image/png;base64,${logoData.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          backgroundColor: '#12172b',
          fontFamily: 'sans-serif',
        }}
      >
        <img
          src={logoSrc}
          width={220}
          height={220}
          style={{ borderRadius: 32 }}
          alt=""
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: '#f5f4f0',
              letterSpacing: '-0.02em',
            }}
          >
            Atlantic Automations
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#a9adc2',
              maxWidth: 860,
              textAlign: 'center',
            }}
          >
            Custom automations that save you time and make you money
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
