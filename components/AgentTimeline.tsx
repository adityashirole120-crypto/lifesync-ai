'use client';

import { useEffect, useState } from 'react';
import { mockAgentRun } from '@/lib/mockData';

export default function AgentTimeline() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [running, setRunning] = useState(false);

  const runPipeline = () => {
    setVisibleCount(0);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;
    if (visibleCount >= mockAgentRun.length) {
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 850);
    return () => clearTimeout(t);
  }, [running, visibleCount]);

  useEffect(() => {
    runPipeline();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display font-semibold text-slate-900">Agent Activity</h3>
          <p className="text-xs text-slate-400">Live pipeline run, just now</p>
        </div>
        <button
          onClick={runPipeline}
          className="text-xs font-medium text-brand bg-brand/10 hover:bg-brand/20 rounded-full px-3 py-1.5 transition-colors"
        >
          Re-run pipeline
        </button>
      </div>

      <ol className="relative pl-6">
        <div className="absolute left-[7px] top-1 bottom-1 w-px timeline-line" />
        {mockAgentRun.map((step, i) => {
          const shown = i < visibleCount;
          const isCurrent = i === visibleCount - 1 && running;
          return (
            <li key={step.agent} className="relative pb-6 last:pb-0">
              <span
                className={`absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                  shown ? 'bg-brand' : 'bg-slate-200'
                } ${isCurrent ? 'animate-pulseDot' : ''}`}
              />
              <div
                className={`transition-opacity duration-300 ${
                  shown ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <p className="text-sm font-medium text-slate-900">{step.agent}</p>
                <p className="text-sm text-slate-500">{shown ? step.action : 'Waiting…'}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
