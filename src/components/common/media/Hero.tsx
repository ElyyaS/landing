import type { CSSProperties } from "react";
import { ThemeImage } from "@/components/common/theme/ThemeImage";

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
      <ThemeImage
        lightSrc="/hero/besat-hero-light.webp"
        darkSrc="/hero/besat-hero-dark.webp"
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1024px) min(70vw, 1440px), calc(100vw - 32px)"
        quality={75}
        draggable={false}
        className="pointer-events-none select-none object-contain object-center"
      />
    </div>
  );
}
