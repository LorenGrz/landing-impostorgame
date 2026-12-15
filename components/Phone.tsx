import Image from 'next/image';
import { BASE } from '../lib/base';

type PhoneProps = {
  /** File name in public/screens, without the extension. */
  shot: string;
  alt: string;
  className?: string;
  /** Classes for the image, e.g. to crop it to the top of the screen on a phone. */
  imgClassName?: string;
  preload?: boolean;
  sizes: string;
};

// A real 390x844 screenshot of the live game (captured at 2x), framed like the phone it was taken on.
export default function Phone({ shot, alt, className = '', imgClassName = 'h-auto', preload = false, sizes }: PhoneProps) {
  return (
    <div className={`phone ${className}`}>
      <Image
        src={`${BASE}/screens/${shot}.webp`}
        alt={alt}
        width={780}
        height={1688}
        sizes={sizes}
        preload={preload}
        className={`block w-full ${imgClassName}`}
      />
    </div>
  );
}
