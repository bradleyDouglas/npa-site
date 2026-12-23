import Image from 'next/image';

type LogoProps = {
  width: number;
  height: number;
  alt?: string;
};

export default function Logo({ width, height, alt = '' }: LogoProps) {
  return (
    <Image
      src="/npa-logo.png"
      alt={alt}
      width={268}
      height={123}
      style={{ width, height, flex: 'none', display: 'block' }}
    />
  );
}
