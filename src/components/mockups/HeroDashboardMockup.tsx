'use client';

import React, { useState } from 'react';
import {
  Send,
  Bot,
  Users,
  BarChart3,
  CheckCheck,
  Sparkles,
  MessageSquare,
} from 'lucide-react';

type TabKey = 'campaigns' | 'inbox' | 'analytics';

export const HeroDashboardMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('campaigns');

  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white shadow-2xl shadow-[#101B35]/10 overflow-hidden">
      {/* Top Window Bar */}
      <div className="flex items-center justify-between border-b border-[#E5EAF2] bg-[#F0FDF4] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-2 text-xs font-semibold text-[#101B35]">
            Pragati AI Workspace
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-white p-0.5 border border-[#E5EAF2]">
          {(
            [
              { key: 'campaigns', label: 'Campaigns' },
              { key: 'inbox', label: 'AI Inbox' },
              { key: 'analytics', label: 'Analytics' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-[#16A34A] text-white'
                  : 'text-[#64748B] hover:text-[#101B35]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
        {/* Left Sidebar */}
        <div className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-[#E5EAF2] bg-[#FAFBFD] p-3">
          <div className="space-y-1">
            {[
              { icon: Send, label: 'Campaigns', tab: 'campaigns' as TabKey },
              { icon: MessageSquare, label: 'AI Inbox', tab: 'inbox' as TabKey },
              { icon: BarChart3, label: 'Analytics', tab: 'analytics' as TabKey },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveTab(item.tab)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === item.tab
                    ? 'bg-[#16A34A]/10 text-[#16A34A]'
                    : 'text-[#64748B] hover:bg-white hover:text-[#101B35]'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#64748B]">
              <Users className="h-4 w-4" />
              Contacts
            </div>
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#64748B]">
              <Bot className="h-4 w-4" />
              AI Flows
            </div>
          </div>

          <div className="rounded-xl border border-[#E5EAF2] bg-white p-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Sample View
            </div>
            <div className="mt-1 text-xs font-semibold text-[#101B35]">
              Illustrative UI Preview
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="md:col-span-9 p-4 sm:p-5 bg-white">
          {activeTab === 'campaigns' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#101B35]">
                    Active WhatsApp Campaigns
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Illustrative campaign overview
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2.5 py-1 text-xs font-semibold text-[#16A34A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Ready
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Audience', value: 'Segment A' },
                  { label: 'Status', value: 'Scheduled' },
                  { label: 'Channel', value: 'WhatsApp' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E5EAF2] bg-[#F0FDF4]/60 p-3"
                  >
                    <div className="text-[11px] text-[#64748B]">{stat.label}</div>
                    <div className="mt-0.5 text-sm font-bold text-[#101B35]">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#E5EAF2] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#101B35]">
                    Seasonal Product Launch
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                    Active
                  </span>
                </div>
                <div className="rounded-lg bg-[#F0FDF4] p-3 text-xs text-[#111827] leading-relaxed">
                  "Hi {'{{name}}'}, our new collection is now live. Reply with{' '}
                  <span className="font-semibold text-[#16A34A]">CATALOG</span> to
                  browse or book a quick consultation."
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span>Automated follow-up enabled</span>
                  <span className="inline-flex items-center gap-1 text-[#16A34A] font-medium">
                    <CheckCheck className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inbox' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center text-xs font-bold">
                    AK
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#101B35]">
                      Customer Inquiry
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      AI Assistant Active
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                  Auto-Reply
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="max-w-[80%] rounded-xl rounded-tl-none bg-[#F0FDF4] p-3 text-[#111827]">
                  Hi, do you offer demo sessions for teams?
                </div>
                <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-none bg-[#16A34A] p-3 text-white">
                  <div className="flex items-center gap-1 text-[10px] text-blue-100 mb-1">
                    <Bot className="h-3 w-3" />
                    Pragati AI Assistant
                  </div>
                  Yes! We offer guided product walkthroughs. Would you like to
                  pick a time slot or speak with a specialist?
                </div>
                <div className="max-w-[75%] rounded-xl rounded-tl-none bg-[#F0FDF4] p-3 text-[#111827]">
                  I would like to book a slot for tomorrow.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#101B35]">
                    Campaign Engagement Overview
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Illustrative sample metrics
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Delivered', value: '98%' },
                  { label: 'Read Rate', value: '74%' },
                  { label: 'Replies', value: '31%' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[#E5EAF2] p-3 text-center"
                  >
                    <div className="text-lg font-bold text-[#16A34A]">{m.value}</div>
                    <div className="text-[11px] text-[#64748B]">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="h-28 flex items-end gap-2 rounded-xl border border-[#E5EAF2] bg-[#FAFBFD] p-4">
                {[45, 62, 54, 78, 86, 72, 92].map((h, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-[#16A34A]/85 transition-all"
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
