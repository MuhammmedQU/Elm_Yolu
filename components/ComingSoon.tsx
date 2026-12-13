import type { LucideIcon } from "lucide-react";

export default function ComingSoon({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-soft text-gold">
        <Icon size={32} aria-hidden />
      </span>
      <h1 className="mt-5 text-3xl font-bold text-primary">{title}</h1>
      <p className="mt-3 text-muted">{text}</p>
    </div>
  );
}