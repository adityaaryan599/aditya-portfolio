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
          alignItems: 'center',
          gap: '56px',
          padding: '72px',
          background: 'linear-gradient(135deg, #fff8ec 0%, #fff0dc 60%, #ffe4c4 100%)',
          color: '#3d060c',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              fontSize: 24,
              letterSpacing: 5,
              textTransform: 'uppercase',
              color: '#a50e1c',
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #a50e1c, #790b13)',
                color: '#fff0dc',
                fontSize: 27,
                fontWeight: 800,
                letterSpacing: 0,
              }}
            >
              AP
            </div>
            CSE Student · Video Storyteller
          </div>
          <div
            style={{
              marginTop: 40,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: 1,
              textTransform: 'uppercase',
              color: '#790b13',
            }}
          >
            Code in my head.
          </div>
          <div
            style={{
              marginTop: 14,
              display: 'flex',
              alignSelf: 'flex-start',
              padding: '8px 22px 12px',
              borderRadius: 14,
              background: 'linear-gradient(135deg, #a50e1c, #790b13)',
              color: '#fff0dc',
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            Stories in my frames.
          </div>
          <div style={{ marginTop: 34, fontSize: 30, color: '#7a4a44' }}>
            Aditya Prasad · Government Engineering College, Khagaria · 2025—2029
          </div>
        </div>
        <div
          style={{
            width: 300,
            height: 380,
            borderRadius: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 46%, rgba(77,124,254,0.35), transparent 55%), linear-gradient(180deg, #0e1626, #070b14)',
            border: '2px solid rgba(77,124,254,0.45)',
            color: '#8fb6ff',
            fontSize: 26,
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: '50%',
              border: '2px dashed rgba(143,182,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffb454',
              fontSize: 22,
              letterSpacing: 2,
            }}
          >
            REC ●
          </div>
        </div>
      </div>
    ),
    size,
  );
}
