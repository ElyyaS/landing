import {
  Landmark ,
  BookOpenCheck,
  GraduationCap,
  Clapperboard,
  ClipboardList,
  MessageSquareHeart,
} from "lucide-react";

import type { PortalSystem } from "@/types/system";

export const portalSystems: PortalSystem[] = [
  {
    id: "administrative",
    title: "سایت رسمی بعثت",
    description: "درگاه رسمی اطلاع‌رسانی و خدمات مجموعه بعثت",
    status: "active",
    href: "https://besat-r.com/",
    icon: Landmark,
    color: "blue",
  },
  {
    id: "finance",
    title: "سامانه درس‌افزار",
    description: "دسترسی به ابزارها و خدمات درس‌افزار",
    status: "active",
    href: "https://erp.darsafzar.ir/",
    icon: BookOpenCheck,
    color: "green",
  },
  {
    id: "education",
    title: "سامانه آموزشی LMS",
    description: "مدیریت دوره‌ها، آموزش‌ها و منابع یادگیری",
    status: "active",
    href: "https://lms.besat-r.com/",
    icon: GraduationCap,
    color: "purple",
  },
  {
    id: "support",
    title: "سامانه محتوا",
    description: "مدیریت و دسترسی به محتوای مجموعه",
    status: "coming-soon",
    icon: Clapperboard,
    color: "orange",
  },
  {
    id: "personnel",
    title: "سامانه کارنامه",
    description: "مشاهده کارنامه‌ها و گزارش‌های عملکرد",
    status: "coming-soon",
    icon: ClipboardList,
    color: "teal",
  },
  {
    id: "security",
    title: "سامانه نظرسنجی",
    description: "ثبت دیدگاه‌ها، پیشنهادها و ارزیابی‌ها",
    status: "coming-soon",
    icon: MessageSquareHeart,
    color: "pink",
  },
];
