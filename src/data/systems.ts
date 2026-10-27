import {
  FileText,
  ChartNoAxesCombined,
  GraduationCap,
  Settings,
  UsersRound,
  ShieldCheck,
} from "lucide-react";
import type { PortalSystem } from "@/types/system";

export const portalSystems: PortalSystem[] = [
  {
    id: "administrative",
    title: "سامانه امور اداری",
    description: "مدیریت امور اداری و منابع انسانی",
    href: "#",
    icon: FileText,
    color: "blue",
  },
  {
    id: "finance",
    title: "سامانه مالی و حسابداری",
    description: "خدمات مالی و گزارش‌های حسابداری",
    href: "#",
    icon: ChartNoAxesCombined,
    color: "green",
  },
  {
    id: "education",
    title: "سامانه آموزشی",
    description: "دوره‌ها و منابع آموزشی",
    href: "#",
    icon: GraduationCap,
    color: "purple",
  },
  {
    id: "support",
    title: "سامانه پشتیبانی",
    description: "درخواست‌ها و پیگیری‌ها",
    href: "#",
    icon: Settings,
    color: "orange",
  },
  {
    id: "personnel",
    title: "سامانه پرسنل",
    description: "اطلاعات پرسنلی و خدمات کارکنان",
    href: "#",
    icon: UsersRound,
    color: "teal",
  },
  {
    id: "security",
    title: "سامانه امنیت",
    description: "مدیریت دسترسی‌ها و امنیت",
    href: "#",
    icon: ShieldCheck,
    color: "pink",
  },
];
