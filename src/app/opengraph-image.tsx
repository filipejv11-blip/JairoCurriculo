import { ImageResponse } from 'next/og';

export const alt =
  'Jairo Araujo Rocha — Pós-vendas Automotivo, Consultoria Comercial, Perícia e Planejamento';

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
          backgroundColor: '#090B0E',
          color: '#F3F0EA',
          padding: '56px 64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 8,
                border: '2px solid #D99B52',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#EAB676',
                fontSize: 22,
                fontWeight: 700,
                fontFamily: 'Georgia, serif',
              }}
            >
              JR
            </div>
            <span style={{ fontSize: 20, color: '#A4AEBA' }}>
              Currículo Executivo
            </span>
          </div>
          <span style={{ fontSize: 20, color: '#EAB676', fontWeight: 600 }}>
            Vitória da Conquista · BA
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.02,
              fontWeight: 700,
              color: '#F3F0EA',
              fontFamily: 'Georgia, serif',
            }}
          >
            Jairo Araujo Rocha
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: '#D99B52',
              fontWeight: 600,
            }}
          >
            Gestão de Pós-vendas, Consultoria Comercial, Perícia Automotiva e Planejamento
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            backgroundColor: '#11151B',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 10,
            padding: '24px 32px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 34, fontWeight: 700, color: '#EAB676' }}>30+</span>
            <span style={{ fontSize: 16, color: '#A4AEBA' }}>Anos de mercado</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 34, fontWeight: 700, color: '#EAB676' }}>9</span>
            <span style={{ fontSize: 16, color: '#A4AEBA' }}>Empresas de destaque</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 34, fontWeight: 700, color: '#EAB676' }}>2</span>
            <span style={{ fontSize: 16, color: '#A4AEBA' }}>Pós-graduações</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 34, fontWeight: 700, color: '#EAB676' }}>500h+</span>
            <span style={{ fontSize: 16, color: '#A4AEBA' }}>Capacitação técnica</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
