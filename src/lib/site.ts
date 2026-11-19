export const SITE_NAME = "مجموعه بعثت";
export const SITE_DESCRIPTION =
  "درگاه رسمی مجموعه آموزشی بعثت در مشهد؛ دسترسی به سامانه‌های آموزشی، اطلاعات تماس و نشانی واحدهای مدارس بعثت.";

// Override this value in production when the landing page is deployed on a
// domain other than the official Besat domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://besat-r.com";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export const SOCIAL_IMAGE = {
  url: absoluteUrl("/hero/besat-hero.webp"),
  width: 1254,
  height: 1254,
  alt: "اثر هنری مجموعه بعثت",
};
