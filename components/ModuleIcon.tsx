import { HeartHandshake, Landmark, Scale, ShieldCheck, Droplets, type LucideIcon } from "lucide-react";
import type { ModuleIcon as Kind } from "@/data/curriculum";

const icons: Record<Kind, LucideIcon> = {
  foundation: Landmark,
  worship: Droplets,
  manhaj: Scale,
  shield: ShieldCheck,
  character: HeartHandshake,
};

export default function ModuleIcon({ kind, size = 22 }: { kind: Kind; size?: number }) {
  const Icon = icons[kind];
  return <Icon size={size} aria-hidden />;
}