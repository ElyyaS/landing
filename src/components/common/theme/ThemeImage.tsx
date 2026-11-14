"use client";

import Image, { type ImageProps } from "next/image";
import { useTheme } from "./ThemeProvider";

type ThemeImageProps = Omit<ImageProps, "src"> & {
  lightSrc: ImageProps["src"];
  darkSrc: ImageProps["src"];
};

/**
 * Renders the image that belongs to the active site theme without loading
 * both variants at the same time.
 */
export function ThemeImage({
  lightSrc,
  darkSrc,
  alt,
  ...props
}: ThemeImageProps) {
  const { theme } = useTheme();

  return (
    <Image
      {...props}
      src={theme === "dark" ? darkSrc : lightSrc}
      alt={alt}
    />
  );
}
