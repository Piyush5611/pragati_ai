'use client';

import React, { useState } from 'react';
import {
  MessageCircle,
  Sparkles,
  Clock,
  Reply,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Customer Inquiry',
    subtitle: 'Inbound WhatsApp message received',
    icon: MessageCircle,
    detail: 'A prospect sends a message from your website, ad, or QR code.',
  },
  {
    id: 2,
    title: 'Automated Welcome',
    subtitle: 'Instant greeting & qualification',
    icon: Sparkles,
    detail: 'Pragati AI replies immediately with a personalized welcome message.',
  },
  {
    id: 3,
    title: 'Smart Follow-up',
    subtitle: 'Scheduled reminder if no reply',
    icon: Clock,
    detail: 'If the customer has not responded, an automated follow-up is sent.',
  },
  {
    id: 4,
    title: 'Customer Response',
    subtitle: 'Two-way conversation continues',
    icon: Reply,
    detail: 'Customer replies and selects an option or asks a question.',
  },
  {
    id: 5,
    title: 'Engagement',
    subtitle: 'Lead nurtured or handed off',
    icon: TrendingUp,
    detail: 'Conversation is logged, tagged, and routed to the right team.',
  },
];

export const WorkflowMockup: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const current = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5 sm:p-6 shadow-lg shadow-[#101B35]/5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5EAF2] pb-4">
        <div>
          <h3 className="text-sm font-bold text-[#101B35]">
            Automated Follow-Up Workflow
          </h3>
          <p className="text-xs text-[#64748B]">
            Click any step below to inspect the automation flow
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#16A34A]">
          No-Code Flow
        </span>
      </div>

      {/* Horizontal Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = step.id === activeStep;
          return (
            <div key={step.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStep(step.id)}
                className={`flex-1 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#16A34A] bg-[#F0FDF4] shadow-xs'
                    : 'border-[#E5EAF2] bg-white hover:border-[#16A34A]/40'
                }`}
              >
                <div
                  className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg ${
                    isActive
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#F0FDF4] text-[#16A34A]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-xs font-bold text-[#101B35]">
                  {step.title}
                </div>
                <div className="mt-0.5 text-[11px] text-[#64748B] line-clamp-2">
                  {step.subtitle}
                </div>
              </button>
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-[#64748B]" />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Step Detail */}
      <div className="rounded-xl border border-[#E5EAF2] bg-[#FAFBFD] p-4 flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A] font-bold text-xs">
          0{current.id}
        </div>
        <div>
          <div className="text-xs font-bold text-[#101B35]">{current.title}</div>
          <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">
            {current.detail}
          </p>
        </div>
      </div>
    </div>
  );
};
