import { ImageResponse } from 'next/og';

export const alt =
  'MapCheck — Free Google Maps Shop Checkup in 7 Indian languages';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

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
          backgroundColor: '#f6f7f4',
          padding: '64px',
          color: '#0f172a',
          fontFamily: 'sans-serif',
          border: '12px solid #065f46',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
            <rect x="6" y="6" width="32" height="32" rx="8" fill="#020617" />
            <rect
              x="2"
              y="2"
              width="32"
              height="32"
              rx="8"
              fill="#059669"
              stroke="#020617"
              strokeWidth="2.5"
            />
            <path
              d="M18 8C13.6 8 10 11.6 10 16C10 21.8 18 29 18 29C18 29 26 21.8 26 16C26 11.6 22.4 8 18 8Z"
              fill="#F8FAFC"
              stroke="#020617"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M14.5 16.2L17 18.7L22 13.7"
              stroke="#059669"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '38px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              MAPCHECK
            </span>
            <span
              style={{
                backgroundColor: '#facc15',
                border: '2px solid #020617',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '18px',
                fontWeight: 800,
              }}
            >
              FREE - NO LOGIN
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#020617',
            }}
          >
            Check if customers can find your shop on Google Maps
          </div>
          <div style={{ fontSize: '26px', color: '#334155', lineHeight: 1.35 }}>
            Instant 0-100 visibility score, guided Fix-it steps, counter Review QR poster &amp;
            WhatsApp toolkit.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #cbd5e1',
            paddingTop: '24px',
            fontSize: '22px',
            fontWeight: 700,
            color: '#065f46',
          }}
        >
          <span>English | Hinglish | Hindi | Marathi | Tamil | Telugu | Kannada</span>
          <span>100% Free | Zero AI Keys</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
