import InsightCard from '@/components/InsightCard';
import AgentTimeline from '@/components/AgentTimeline';
import RecommendationsPanel from '@/components/RecommendationsPanel';
import { mockUser, mockEvents } from '@/lib/mockData';

export default function DashboardPage() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <main className="min-h-screen bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-slate-400">{greeting}</p>
            <h1 className="font-display text-2xl font-semibold text-slate-900">
              {mockUser.name} 👋
            </h1>
          </div>
          <div className="bg-white rounded-2xl shadow-card px-5 py-3 text-right">
            <p className="text-xs text-slate-400">AI Engagement Score</p>
            <p className="font-display text-2xl font-semibold text-success">
              {mockUser.engagement_score}
            </p>
          </div>
        </div>

        {/* Insight cards */}
        <section className="mb-8">
          <h2 className="font-display text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            What LifeSync noticed today
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockEvents.map((evt) => (
              <InsightCard
                key={evt.id}
                label={evt.label}
                detail={evt.detail}
                time={evt.time}
                icon={evt.icon}
              />
            ))}
          </div>
        </section>

        {/* Timeline + Recommendations */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2">
            <AgentTimeline />
          </div>
          <div className="lg:col-span-3">
            <RecommendationsPanel />
          </div>
        </section>
      </div>
    </main>
  );
}
