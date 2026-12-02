import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#090B0E',
          borderRadius: 12,
          border: '2px solid #D99B52',
          color: '#EAB676',
          fontSize: 27,
          fontWeight: 700,
          fontFamily: 'Georgia, serif',
        }}
      >
        JR
      </div>
    ),
    {
      ...size,
    }
  );
}
