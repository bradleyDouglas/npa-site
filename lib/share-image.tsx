import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const shareImageAlt = 'Nebraska Pickleball Association. Bringing organized pickleball to your city.';
export const shareImageSize = { width: 1200, height: 630 };
export const shareImageType = 'image/png';

export async function shareImage() {
  const [logo, heading, body] = await Promise.all([
    readFile(join(process.cwd(), 'public/npa-logo.png')),
    readFile(join(process.cwd(), 'assets/BarlowCondensed-Bold.ttf')),
    readFile(join(process.cwd(), 'assets/Barlow-SemiBold.ttf')),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#2B2B2B',
          color: '#F4EEE1',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <img src={logoSrc} width={168} height={77} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Barlow Condensed', textTransform: 'uppercase', lineHeight: 1 }}>
            <span style={{ fontSize: 42, letterSpacing: 1 }}>Nebraska Pickleball</span>
            <span style={{ fontSize: 28, letterSpacing: 6, marginTop: 8 }}>Association</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ width: 96, height: 8, background: '#B3122E' }} />
          <div style={{ fontFamily: 'Barlow Condensed', fontSize: 84, lineHeight: 0.92, textTransform: 'uppercase' }}>
            Bringing organized pickleball to your city
          </div>
          <div style={{ fontFamily: 'Barlow', fontSize: 32, color: '#C9C3B6' }}>
            Leagues, tournaments, ratings and rankings across Nebraska.
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: 'Barlow Condensed', data: heading, style: 'normal', weight: 700 },
        { name: 'Barlow', data: body, style: 'normal', weight: 600 },
      ],
    },
  );
}
