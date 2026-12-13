import { BookOpen, House, ShieldQuestion, Sparkles, User, type LucideIcon } from "lucide-react";

export const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Ana səhifə", icon: House },
  { href: "/lessons", label: "Dərslər", icon: BookOpen },
  { href: "/doubts", label: "Şübhə Qıran (Şübhələrə Cavab)", icon: ShieldQuestion },
  { href: "/adhkar", label: "Gündəlik Zikrlər (Əzkar)", icon: Sparkles },
  { href: "/profile", label: "Profil", icon: User },
];

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}