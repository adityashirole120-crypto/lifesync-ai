'use client';

import { Wallet, CreditCard, Plane, Cake, Home, Heart, LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  salary: Wallet,
  card: CreditCard,
  travel: Plane,
  birthday: Cake,
  rent: Home,
  wedding: Heart,
};

type Props = {
  label: string;
  detail: string;
  time: string;
  icon: keyof typeof ICONS;
};

export default function InsightCard({ label, detail, time, icon }: Props) {
  const Icon = ICONS[icon] ?? Wallet;

  return (
    <div className="bg-white rounded-2xl shadow-card p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-transform">
      <div className="rounded-xl bg-brand/10 text-brand p-3 shrink-0">
        <Icon size={20} strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <p className="font-display font-semibold text-sm text-slate-900">{label}</p>
        <p className="text-sm text-slate-500 mt-0.5">{detail}</p>
        <p className="text-xs text-slate-400 mt-2">{time}</p>
      </div>
    </div>
  );
}
