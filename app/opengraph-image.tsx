import { ImageResponse } from 'next/og'
import { profile, thesis } from '@/lib/content'

export const alt = `${profile.name} · ${profile.role.en}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#151413',
          padding: '56px 64px',
          boxSizing: 'border-box',
          border: '1px solid rgba(235, 232, 224, 0.14)',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          color: '#ebe8e0',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingBottom: '20px',
            borderBottom: '1px solid rgba(235, 232, 224, 0.14)',
          }}
        >
          <span
            style={{
              fontSize: 15,
              fontWeight: 600,
              fontFamily: 'monospace',
              color: '#ebe8e0',
            }}
          >
            /{profile.handle}
          </span>
          <span
            style={{
              fontSize: 13,
              fontFamily: 'monospace',
              color: '#9e9a91',
            }}
          >
            Argentina · {profile.location.timezone}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: '12px',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 58,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ebe8e0',
              marginBottom: '12px',
              fontFamily: 'Georgia, serif',
            }}
          >
            {profile.name}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 500,
              color: '#d97c38',
              marginBottom: '18px',
            }}
          >
            {profile.role.es}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 18,
              lineHeight: 1.55,
              color: '#b8b3a8',
              maxWidth: '980px',
            }}
          >
            {thesis.es}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            width: '100%',
            border: '1px solid rgba(235, 232, 224, 0.14)',
            backgroundColor: '#1d1c1a',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              padding: '16px 20px',
              borderRight: '1px solid rgba(235, 232, 224, 0.14)',
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 600, color: '#ebe8e0', fontFamily: 'monospace' }}>
              3,500+
            </span>
            <span style={{ fontSize: 12, color: '#9e9a91', marginTop: '4px' }}>
              Usuarios en Sistemas Críticos OSS
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              padding: '16px 20px',
              borderRight: '1px solid rgba(235, 232, 224, 0.14)',
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 600, color: '#d97c38', fontFamily: 'monospace' }}>
              130k+ / mes
            </span>
            <span style={{ fontSize: 12, color: '#9e9a91', marginTop: '4px' }}>
              Incidentes ITSM · -25% MTTR
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              padding: '16px 20px',
              borderRight: '1px solid rgba(235, 232, 224, 0.14)',
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 600, color: '#ebe8e0', fontFamily: 'monospace' }}>
              gripm &amp; MCP
            </span>
            <span style={{ fontSize: 12, color: '#9e9a91', marginTop: '4px' }}>
              Tooling Open Source &amp; Agentes IA
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              padding: '16px 20px',
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 600, color: '#ebe8e0', fontFamily: 'monospace' }}>
              End-to-End
            </span>
            <span style={{ fontSize: 12, color: '#9e9a91', marginTop: '4px' }}>
              Negocio, Producto &amp; Arquitectura
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
