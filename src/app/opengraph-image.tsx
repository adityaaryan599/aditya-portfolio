import { ImageResponse } from 'next/og';

export const alt =
  'Aditya Prasad — CSE (AI & ML) student building web projects and visual stories';
export const size = { width: 1200, height: 630 };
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
          justifyContent: 'center',
          padding: '72px',
          background:
            'radial-gradient(circle at 80% 10%, rgba(117,167,255,0.35), transparent 45%), linear-gradient(135deg, #050b1e 0%, #101b40 55%, #1b1440 100%)',
          color: '#f6f8ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            fontSize: 26,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#aebcda',
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #5a7cff, #a76dff)',
              color: '#ffffff',
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 0,
            }}
          >
            AP
          </div>
          Digital Universe
        </div>
        <div
          style={{
            marginTop: 44,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          Aditya Prasad
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 38,
            lineHeight: 1.35,
            color: '#c3cfe8',
            maxWidth: 980,
          }}
        >
          CSE (AI &amp; ML) student building web projects and visual stories.
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 28,
            color: '#8ee5f0',
          }}
        >
          Government Engineering College, Khagaria · 2025—2029
        </div>
      </div>
    ),
    size,
  );
}
