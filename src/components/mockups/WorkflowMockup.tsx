'use client';

import React from 'react';
import { MessageSquare, Bot, UserCheck, ArrowDown } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    tag: 'Trigger',
    title: 'Customer sends "PRICE" or "DEMO"',
    desc: 'Incoming WhatsApp message detected automatically',
    badgeBg: 'bg-[#DCFCE7] text-[#15803D]',
  },
  {
    icon: Bot,
    tag: 'AI Agent',
    title: 'Understands intent & shares details',
    desc: 'Replies using your business info & product catalog',
    badgeBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
  },
  {
    icon: UserCheck,
    tag: 'Action',
    title: 'Qualifies lead & schedules follow-up',
    desc: 'Assigns to sales team & sets automated reminder',
    badgeBg: 'bg-[#F0FDF4] text-[#16A34A]',
  },
];

export const WorkflowMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
        <div>
          <div className="text-xs font-bold text-[#0F172A]">AI Agent Workflow</div>
          <div className="text-[10px] text-[#64748B]">Automated Lead &amp; Support Routing</div>
        </div>
        <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[9px] font-bold text-[#16A34A]">
          Active ✓
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.tag}>
              <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-[#16A34A] shadow-2xs">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#0F172A] truncate">
                      {step.title}
                    </span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold ${step.badgeBg}`}>
                      {step.tag}
                    </span>
                  </div>
                  <div className="text-[9px] text-[#64748B] mt-0.5 truncate">{step.desc}</div>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="h-3.5 w-3.5 text-[#25D366]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
