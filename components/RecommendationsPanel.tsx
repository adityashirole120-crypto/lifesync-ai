'use client';

import { mockRecommendations } from '@/lib/mockData';
import { Mail, MessageCircle, Bell, LayoutDashboard, LucideIcon } from 'lucide-react';

const CHANNEL_ICON: Record<string, LucideIcon> = {
  email: Mail,
  whatsapp: MessageCircle,
  push: Bell,
  dashboard: LayoutDashboard,
};

export default function RecommendationsPanel() {
  return (
    <div className="bg-white rounded-2xl shadow-card p-6">
      <h3 className="font-display font-semibold text-slate-900 mb-4">Recommended Actions</h3>
      <div className="space-y-3">
        {mockRecommendations.map((rec) => {
          const Icon = CHANNEL_ICON[rec.channel];
          return (
            <div
              key={rec.id}
              className="flex items-center justify-between gap-4 border border-slate-100 rounded-xl p-4 hover:border-brand/30 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="rounded-lg bg-slate-50 text-slate-500 p-2 shrink-0">
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">{rec.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{rec.reason}</p>
                  <p className="text-xs font-medium text-green-600 mt-1">
                     AI Confidence: {rec.confidence}%
                  </p>
                  <span
                    className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          rec.priority === 'High'
                           ? 'bg-red-100 text-red-700'
                           : rec.priority === 'Medium'
                           ? 'bg-yellow-100 text-yellow-700'
                           : 'bg-green-100 text-green-700'
  }`}
>
  {rec.priority} Priority
</span>
                </div>
              </div>
              <button className="shrink-0 text-xs font-medium bg-brand text-white rounded-full px-4 py-2 hover:bg-brand-light transition-colors">
                {rec.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
