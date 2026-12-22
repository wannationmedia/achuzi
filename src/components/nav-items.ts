import { Home, MessageCircle, Sparkles, LibraryBig, User, type LucideIcon } from "lucide-react";
import type { I18nKey } from "@/lib/i18n";

export const NAV_ITEMS: { href: string; key: I18nKey; icon: LucideIcon }[] = [
  { href: "/home", key: "nav.home", icon: Home },
  { href: "/chat", key: "nav.chat", icon: MessageCircle },
  { href: "/tools", key: "nav.tools", icon: Sparkles },
  { href: "/library", key: "nav.library", icon: LibraryBig },
  { href: "/profile", key: "nav.profile", icon: User },
];
