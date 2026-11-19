import type { LucideIcon } from "lucide-react";

export type PortalSystemStatus = "active" | "coming-soon";

export type PortalSystem = {
  id: string;
  title: string;
  description: string;
  status: PortalSystemStatus;
  href?: string;
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "orange" | "teal" | "pink";
};
