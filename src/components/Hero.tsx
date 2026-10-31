import Image from "next/image";
import type { CSSProperties } from "react";

export type HeroProps = {
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
};

export default function Hero({
  className = "",
  priority = true,
  style,
}: HeroProps) {
  return (
    <div
      role="img"
      aria-label="اثر هنری بعثت با نشان رسمی مجموعه"
      className={`absolute inset-0 h-full w-full min-h-0 min-w-0 overflow-hidden ${className}`}
      style={style}
    >
      <Image
        src="/hero/besat-premium.webp"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, 50vw"
        quality={90}
        draggable={false}
        className="pointer-events-none select-none object-cover object-center"
      />
    </div>
  );
}
