import type { LucideIcon } from "lucide-react";

export type PortalSystem = {
  id: string;
  title: string;
  description: string;
  href?: string;
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "orange" | "teal" | "pink";
};
