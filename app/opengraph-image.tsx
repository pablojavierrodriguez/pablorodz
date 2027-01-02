import { ImageResponse } from 'next/og'
import { profile } from '@/lib/content'

export const alt = `${profile.name} · Solutions & Product Architect`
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
          backgroundColor: '#09090b',
          backgroundImage:
            'linear-gradient(125deg, transparent 20%, rgba(255, 255, 255, 0.045) 48%, transparent 72%)',
          padding: '56px 64px',
          boxSizing: 'border-box',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          color: '#f4f4f5',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: '#a1a1aa',
              textTransform: 'uppercase',
              fontFamily: 'monospace',
            }}
          >
            Product Thinking · Solution Architecture · Digital Transformation
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '8px',
              padding: '6px 14px',
              color: '#f4f4f5',
              fontSize: 16,
              fontWeight: 600,
              fontFamily: 'monospace',
            }}
          >
            /{profile.handle}
          </div>
        </div>

        {/* Main Hero */}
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
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              marginBottom: '14px',
            }}
          >
            {profile.name}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 24,
              fontWeight: 500,
              color: '#e4e4e7',
              letterSpacing: '-0.01em',
              marginBottom: '18px',
            }}
          >
            Solutions &amp; Product Architect · Remote (UTC-3)
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 19,
              lineHeight: 1.55,
              color: '#a1a1aa',
              maxWidth: '960px',
            }}
          >
            Solution architectures and production-ready digital products - bridging product judgment, UX, and scalable systems.
          </div>
        </div>

        {/* Bottom Monochrome Pillars */}
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '245px',
              backgroundColor: '#111114',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '14px 18px',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 700, color: '#f4f4f5', marginBottom: '4px', fontFamily: 'monospace' }}>
              +25% / -15%
            </span>
            <span style={{ fontSize: 12, color: '#a1a1aa', lineHeight: 1.35 }}>
              ITSM automation &amp; delivery time
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '245px',
              backgroundColor: '#111114',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '14px 18px',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 700, color: '#f4f4f5', marginBottom: '4px', fontFamily: 'monospace' }}>
              3,500+
            </span>
            <span style={{ fontSize: 12, color: '#a1a1aa', lineHeight: 1.35 }}>
              Users converged on core OSS
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '245px',
              backgroundColor: '#111114',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '14px 18px',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 700, color: '#f4f4f5', marginBottom: '4px', fontFamily: 'monospace' }}>
              gripm &amp; MCP
            </span>
            <span style={{ fontSize: 12, color: '#a1a1aa', lineHeight: 1.35 }}>
              Open-source Git cockpit &amp; gates
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '245px',
              backgroundColor: '#111114',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '14px 18px',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 700, color: '#f4f4f5', marginBottom: '4px', fontFamily: 'monospace' }}>
              B2B &amp; SaaS
            </span>
            <span style={{ fontSize: 12, color: '#a1a1aa', lineHeight: 1.35 }}>
              Enterprise integration &amp; systems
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
