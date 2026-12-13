import { BookOpen, House, ShieldQuestion, Sparkles, User, Users, type LucideIcon } from "lucide-react";

export const navItems: { href: string; label: string; mobileLabel?: string; icon: LucideIcon }[] = [
  { href: "/", label: "Ana səhifə", mobileLabel: "Ana səhifə", icon: House },
  { href: "/lessons", label: "Dərslər", icon: BookOpen },
  { href: "/sahabeler", label: "Səhabələr", mobileLabel: "Səhabə", icon: Users },
  { href: "/doubts", label: "Şübhələr", mobileLabel: "Şübhələr", icon: ShieldQuestion },
  { href: "/adhkar", label: "Əzkar", icon: Sparkles },
  { href: "/profile", label: "Profil", icon: User },
];

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}