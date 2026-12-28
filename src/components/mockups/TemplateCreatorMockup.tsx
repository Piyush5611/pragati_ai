'use client';

import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const TemplateCreatorMockup: React.FC = () => {
  return (
    <div className="rounded-xl bg-gradient-to-br from-[#F0FDF4] via-[#F8FAFC] to-[#ECFDF5] p-3.5 h-60 flex flex-col justify-center border border-[#DCFCE7]">
      <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-[#E2E8F0] space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
          <div className="flex items-center gap-2">
            <img
              src="/images/pragati-icon.jpg"
              alt="Pragati AI"
              className="h-5 w-5 rounded-full object-contain"
            />
            <span className="text-[11px] font-bold text-[#0F172A]">Create Template</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[8px] font-bold text-[#16A34A]">
            <Sparkles className="h-2.5 w-2.5" />
            Marketing
          </span>
        </div>

        {/* Message Box with {{1}} Variable */}
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F8FAFC] p-2.5 min-h-[68px]">
          <div className="flex items-center justify-between text-[8px] font-semibold text-[#64748B] mb-1">
            <span>Message Body</span>
            <span className="rounded bg-[#DCFCE7] px-1.5 py-0.5 font-bold text-[#16A34A]">
              + {'{{1}}'} Name
            </span>
          </div>
          <p className="text-[10px] text-[#0F172A] leading-relaxed font-medium">
            Hello{' '}
            <span className="rounded bg-[#DCFCE7] px-1 py-0.5 font-bold text-[#15803D]">
              {'{{1}}'}
            </span>
            , unlock 20% OFF on your festive order today!
          </p>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between rounded-xl bg-[#25D366] px-3 py-1.5 text-[10px] font-bold text-white">
          <span>Template Ready to Send</span>
          <CheckCircle2 className="h-3.5 w-3.5 text-white" />
        </div>
      </div>
    </div>
  );
};
