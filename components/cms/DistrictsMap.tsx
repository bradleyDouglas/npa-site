'use client';

import { SHAPES } from '@/lib/district-map';

const FILLS = [
  '#B3122E',
  '#C4465C',
  '#960F27',
  '#BB2C45',
  '#1F5FA6',
  '#5082BA',
  '#1A508B',
  '#3871B0',
  '#6792C2',
  '#D9A21B',
  '#E1B64D',
  '#B68817',
  '#DDAC34',
  '#E5C064',
  '#CA9719',
  '#2F7D55',
  '#5D9A7A',
  '#276947',
  '#468B68',
  '#72A78B',
  '#2C744F',
];

const shapes = SHAPES as Record<string, string>;

export function DistrictsMap({
  selected,
  opacity,
  onPick,
}: {
  selected: number;
  opacity: (number: number) => number;
  onPick: (number: number) => void;
}) {
  const selectedShape = shapes[`p${selected}`];
  return (
    <svg
      id="map"
      viewBox="24 126 938 423"
      role="img"
      aria-label="Map of Nebraska divided into 21 pickleball districts in four sections"
      className="mt-4 block h-auto w-full scroll-mt-[110px]"
    >
      <g>
        {FILLS.map((fill, index) => {
          const number = index + 1;
          return (
            <path
              key={number}
              className="ds"
              d={shapes[`p${number}`]}
              fill={fill}
              stroke="#fff"
              strokeWidth="1.2"
              opacity={opacity(number)}
              onClick={() => onPick(number)}
            />
          );
        })}
        {selectedShape ? (
          <>
            <path d={selectedShape} fill="none" stroke="#fff" strokeWidth="4.6" strokeLinejoin="round" pointerEvents="none" />
            <path d={selectedShape} fill="none" stroke="#1F1E1D" strokeWidth="2.4" strokeLinejoin="round" pointerEvents="none" />
          </>
        ) : null}
        <g pointerEvents="none" className="map-text">
          <circle cx="821.5" cy="305.1" r="8.5" fill="#fff" />
          <text x="821.5" y="308.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">1</text>
          <circle cx="835.9" cy="397.9" r="8.5" fill="#fff" />
          <text x="835.9" y="401.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">2</text>
          <circle cx="654.5" cy="305.1" r="8.5" fill="#fff" />
          <text x="654.5" y="308.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">3</text>
          <circle cx="789.1" cy="252.5" r="8.5" fill="#fff" />
          <text x="789.1" y="256.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">4</text>
          <circle cx="767" cy="411" r="8.5" fill="#fff" />
          <text x="767" y="414.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">5</text>
          <circle cx="792.0" cy="463.5" r="8.5" fill="#fff" />
          <text x="792.0" y="467.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">6</text>
          <circle cx="668.9" cy="466.4" r="8.5" fill="#fff" />
          <text x="668.9" y="470.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">7</text>
          <circle cx="739.4" cy="487.1" r="8.5" fill="#fff" />
          <text x="739.4" y="490.9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">8</text>
          <circle cx="833.0" cy="438.9" r="8.5" fill="#fff" />
          <text x="833.0" y="442.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">9</text>
          <circle cx="728" cy="318" r="8.5" fill="#fff" />
          <text x="728" y="321.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">10</text>
          <circle cx="588.2" cy="383.5" r="8.5" fill="#fff" />
          <text x="588.2" y="387.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">11</text>
          <circle cx="625.0" cy="510.6" r="8.5" fill="#fff" />
          <text x="625.0" y="514.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">12</text>
          <circle cx="519.8" cy="430.3" r="8.5" fill="#fff" />
          <text x="519.8" y="434.1" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">13</text>
          <circle cx="430" cy="414" r="8.5" fill="#fff" />
          <text x="430" y="417.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">14</text>
          <circle cx="435.6" cy="316.9" r="8.5" fill="#fff" />
          <text x="435.6" y="320.7" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">15</text>
          <circle cx="315.4" cy="288.6" r="8.5" fill="#fff" />
          <text x="315.4" y="292.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">16</text>
          <circle cx="324.0" cy="477.6" r="8.5" fill="#fff" />
          <text x="324.0" y="481.4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">17</text>
          <circle cx="472.3" cy="206.4" r="8.5" fill="#fff" />
          <text x="472.3" y="210.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">18</text>
          <circle cx="166.3" cy="342.0" r="8.5" fill="#fff" />
          <text x="166.3" y="345.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">19</text>
          <circle cx="199.4" cy="396.0" r="8.5" fill="#fff" />
          <text x="199.4" y="399.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">20</text>
          <circle cx="84.2" cy="186.8" r="8.5" fill="#fff" />
          <text x="84.2" y="190.6" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F1E1D">21</text>
          <circle cx="135.1" cy="158.7" r="2.4" fill="#fff" />
          <text x="141.1" y="162.7" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Chadron</text>
          <circle cx="148.1" cy="258.8" r="2.4" fill="#fff" />
          <text x="154.1" y="262.8" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Alliance</text>
          <circle cx="383.8" cy="152.6" r="2.4" fill="#fff" />
          <text x="389.8" y="156.6" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Valentine</text>
          <circle cx="577.2" cy="209.9" r="2.4" fill="#fff" />
          <text x="571.2" y="213.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">O&apos;Neill</text>
          <circle cx="67.4" cy="291.0" r="2.4" fill="#fff" />
          <text x="73.4" y="295.0" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Scottsbluff</text>
          <circle cx="67.8" cy="376.5" r="2.4" fill="#1F1E1D" />
          <text x="73.8" y="380.5" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Kimball</text>
          <circle cx="137.4" cy="389.1" r="2.4" fill="#1F1E1D" />
          <text x="143.4" y="393.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Sidney</text>
          <circle cx="265.1" cy="391.1" r="2.4" fill="#fff" />
          <text x="271.1" y="395.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#fff">Ogallala</text>
          <circle cx="362.1" cy="391.6" r="2.4" fill="#fff" />
          <text x="362.1" y="385.6" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">North Platte</text>
          <circle cx="376.3" cy="515.1" r="2.4" fill="#1F1E1D" />
          <text x="382.3" y="519.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">McCook</text>
          <circle cx="476.4" cy="354.1" r="2.4" fill="#1F1E1D" />
          <text x="482.4" y="358.1" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Broken Bow</text>
          <circle cx="548.8" cy="326.8" r="2.4" fill="#1F1E1D" />
          <text x="554.8" y="330.8" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Ord</text>
          <circle cx="466.1" cy="437.7" r="2.4" fill="#1F1E1D" />
          <text x="466.1" y="431.7" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Lexington</text>
          <circle cx="533.0" cy="448.7" r="2.4" fill="#1F1E1D" />
          <text x="533.0" y="462.7" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Kearney</text>
          <circle cx="503.7" cy="483.4" r="2.4" fill="#1F1E1D" />
          <text x="509.7" y="487.4" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Holdrege</text>
          <circle cx="608.1" cy="418.4" r="2.4" fill="#1F1E1D" />
          <text x="602.1" y="416.4" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Grand</text>
          <text x="602.1" y="427.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Island</text>
          <circle cx="603.5" cy="463.9" r="2.4" fill="#1F1E1D" />
          <text x="609.5" y="467.9" textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Hastings</text>
          <circle cx="707.0" cy="350.3" r="2.4" fill="#1F1E1D" />
          <text x="707.0" y="344.3" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Columbus</text>
          <circle cx="684.3" cy="426.1" r="2.4" fill="#fff" />
          <text x="678.3" y="430.1" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">York</text>
          <circle cx="702.1" cy="268.9" r="2.4" fill="#fff" />
          <text x="696.1" y="272.9" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">Norfolk</text>
          <circle cx="795.4" cy="349.9" r="2.4" fill="#fff" />
          <text x="795.4" y="343.9" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">Fremont</text>
          <circle cx="778.2" cy="433.9" r="2.4" fill="#fff" />
          <text x="778.2" y="427.9" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">Lincoln</text>
          <circle cx="770.1" cy="506.3" r="2.4" fill="#fff" />
          <text x="764.1" y="510.3" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#fff">Beatrice</text>
        </g>
        <g pointerEvents="none" fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif" fontWeight="700" fontSize="25" textAnchor="middle">
          <text x="172.8" y="221.2" fill="#fff">WEST</text>
          <text x="506.9" y="310.9" fill="#1F1E1D">CENTRAL</text>
          <text x="680.4" y="197.6" fill="#fff">NORTHEAST</text>
          <text x="722.9" y="536.9" fill="#fff">SOUTHEAST</text>
        </g>
      </g>
      <g pointerEvents="none" className="map-text">
        <path d="M803.9 207.7L819.0 207.7" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="803.9" cy="207.7" r="2.4" fill="#1F1E1D" />
        <text x="823.0" y="211.7" fontSize="11.5" fontWeight="600" fill="#1F1E1D">South Sioux City</text>
        <path d="M833.3 334.8L876.0 332" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="833.3" cy="334.8" r="2.4" fill="#1F1E1D" />
        <text x="880.0" y="336" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Blair</text>
        <path d="M852.7 373.7L876.0 356" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="852.7" cy="373.7" r="2.4" fill="#1F1E1D" />
        <text x="880.0" y="360" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Omaha</text>
        <path d="M841.7 387.6L876.0 374" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="841.7" cy="387.6" r="2.4" fill="#1F1E1D" />
        <path transform="translate(884 373.5) scale(.62)" d="M0 -10L2.9 -3.6L9.8 -2.9L4.6 1.7L6.2 8.5L0 4.9L-6.2 8.5L-4.6 1.7L-9.8 -2.9L-2.9 -3.6Z" fill="#D9A21B" stroke="#1F1E1D" strokeWidth="1.6" />
        <text x="893.0" y="378" fontSize="11.5" fontWeight="700" fill="#1F1E1D">Papillion</text>
        <path d="M854.7 388.0L876.0 392" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="854.7" cy="388.0" r="2.4" fill="#1F1E1D" />
        <text x="880.0" y="396" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Bellevue</text>
        <path d="M857.9 406.8L876.0 411" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="857.9" cy="406.8" r="2.4" fill="#1F1E1D" />
        <text x="880.0" y="415" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Plattsmouth</text>
        <path d="M860.3 451.7L876.0 451.7" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="860.3" cy="451.7" r="2.4" fill="#1F1E1D" />
        <text x="880.0" y="455.7" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Nebraska City</text>
        <path d="M862.3 489.6L884.0 489.6" stroke="#1F1E1D" strokeWidth="1" fill="none" />
        <circle cx="862.3" cy="489.6" r="2.4" fill="#1F1E1D" />
        <text x="888.0" y="493.6" fontSize="11.5" fontWeight="600" fill="#1F1E1D">Auburn</text>
      </g>
    </svg>
  );
}
