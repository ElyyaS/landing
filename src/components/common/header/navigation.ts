import {
  BookOpenCheck,
  Handshake,
  Info,
  LayoutGrid,
  MessageCircle,
} from "lucide-react";

export const navigationLinks = [
  {
    label: "\u0633\u0627\u0645\u0627\u0646\u0647\u200c\u0647\u0627",
    href: "#systems",
    icon: LayoutGrid,
  },
  {
    label: "\u0645\u0639\u0631\u0641\u06cc \u0633\u0627\u0645\u0627\u0646\u0647\u200c\u0647\u0627",
    href: "#systems-introduction",
    icon: BookOpenCheck,
  },
  {
    label: "\u062f\u0631\u0628\u0627\u0631\u0647 \u0645\u0627",
    href: "#about-us",
    icon: Info,
  },
  {
    label: "\u062a\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627",
    href: "#contact-us",
    icon: MessageCircle,
  },
  {
    label: "\u0647\u0645\u06a9\u0627\u0631\u06cc \u0628\u0627 \u0645\u0627",
    href: "#cooperation",
    icon: Handshake,
  },
] as const;
