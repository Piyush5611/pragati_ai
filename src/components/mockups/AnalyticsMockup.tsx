'use client';

import React from 'react';
import { TrendingUp, Send, CheckCheck, Eye, MessageSquare } from 'lucide-react';

const metrics = [
  { label: 'Messages Sent', value: '48,750', change: '+18%', icon: Send },
  { label: 'Delivered', value: '94.2%', change: '+2.4%', icon: CheckCheck },
  { label: 'Read Rate', value: '78.4%', change: '+6.1%', icon: Eye },
  { label: 'Replies', value: '3,840', change: '+14%', icon: MessageSquare },
];

const dailyBars = [
  { day: 'Dec 20', sentH: 'h-14', readH: 'h-10' },
  { day: 'Dec 21', sentH: 'h-18', readH: 'h-14' },
  { day: 'Dec 22', sentH: 'h-16', readH: 'h-12' },
  { day: 'Dec 23', sentH: 'h-22', readH: 'h-16' },
  { day: 'Dec 24', sentH: 'h-20', readH: 'h-15' },
  { day: 'Dec 25', sentH: 'h-24', readH: 'h-20' },
  { day: 'Dec 26', sentH: 'h-20', readH: 'h-16' },
];

export const AnalyticsMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
        <div>
          <div className="text-xs font-bold text-[#0F172A]">Campaign Performance &amp; Insights</div>
          <div className="text-[10px] text-[#64748B]">Last 7 days • WhatsApp Broadcasts</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
          <TrendingUp className="h-3 w-3" />
          +18.4% Growth
        </span>
      </div>

      {/* 4 KPI Cards */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="text-[9px] font-bold text-[#16A34A]">{m.change}</span>
              </div>
              <div className="mt-1.5 text-sm font-extrabold text-[#0F172A]">{m.value}</div>
              <div className="text-[9px] font-medium text-[#64748B]">{m.label}</div>
            </div>
          );
        })}
      </div>

      {/* 7-Day Bar Chart */}
      <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
        <div className="flex items-center justify-between text-[10px] mb-2">
          <span className="font-bold text-[#0F172A]">Delivery vs Read Trend</span>
          <div className="flex items-center gap-3 text-[9px] font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#BBF7D0]" />
              Sent
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              Read
            </span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
          {dailyBars.map((b) => (
            <div key={b.day} className="flex flex-col items-center gap-1">
              <div className="flex items-end gap-1 h-24">
                <span className={`w-2.5 rounded-t-sm bg-[#BBF7D0] ${b.sentH}`} />
                <span className={`w-2.5 rounded-t-sm bg-[#25D366] ${b.readH}`} />
              </div>
              <span className="text-[8px] font-medium text-[#64748B]">{b.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
