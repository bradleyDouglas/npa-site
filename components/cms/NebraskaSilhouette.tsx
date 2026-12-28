import { SHAPES } from '@/lib/district-map';

export function NebraskaSilhouette() {
  return (
    <svg viewBox="22 128 902 423" aria-hidden="true" className="block h-auto w-full">
      {Object.entries(SHAPES as Record<string, string>).map(([key, path]) => (
        <path key={key} d={path} fill="#B3122E" stroke="#2B2B2B" strokeWidth="3" />
      ))}
    </svg>
  );
}
