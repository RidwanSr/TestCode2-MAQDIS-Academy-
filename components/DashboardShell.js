'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import StatCard from './StatCard';
import UserChart from './UserChart';
import SummaryCard from './SummaryCard';
import { stats, summaries } from '../data/dashboard';

export default function DashboardShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f3f6fb] text-slate-800">
      <div className="flex min-h-screen">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <section className="flex min-w-0 flex-1 flex-col">
          <Topbar onMenuClick={() => setSidebarOpen(true)} />

          <div className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-5">
              <div className="animate-panel rounded-lg bg-white px-5 py-4 shadow-soft ring-1 ring-slate-200">
                <h1 className="text-base font-semibold text-slate-900">Dashboard</h1>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {stats.map((item, index) => (
                  <StatCard key={item.title} {...item} delay={index * 80} />
                ))}
              </div>

              <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
                <UserChart />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                  {summaries.map((item, index) => (
                    <SummaryCard key={item.title} {...item} delay={index * 90} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
