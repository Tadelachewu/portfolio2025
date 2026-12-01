import { ImageResponse } from 'next/og';

// Preview card shown when the site link is shared on LinkedIn, Telegram, WhatsApp, X, etc.
export const alt = 'Tadele Mesfin, Full-Stack & AI Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#FBB536',
          color: '#111827',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase' }}>
          Software Engineer
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 16 }}>Tadele Mesfin</div>
        <div style={{ fontSize: 40, marginTop: 24, maxWidth: 1000 }}>
          Full-stack web apps, Flutter mobile apps and AI tools with MCP
        </div>
        <div style={{ fontSize: 30, marginTop: 56, opacity: 0.8 }}>tadele-mesfin2025.vercel.app</div>
      </div>
    ),
    size
  );
}
