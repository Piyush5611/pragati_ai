'use client';

import React from 'react';
import { Bot, CheckCircle2, UserCheck } from 'lucide-react';

export const ChatbotMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* WhatsApp Bot Header */}
      <div className="flex items-center justify-between rounded-xl bg-[#075E54] px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-1 text-xs font-bold leading-none">
              <span>Pragati AI Bot</span>
              <CheckCircle2 className="h-3 w-3 text-[#38BDF8] fill-[#38BDF8] stroke-[#075E54]" />
            </div>
            <div className="text-[9px] text-white/80 mt-0.5">24×7 Instant Auto-Replies</div>
          </div>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[9px] font-semibold">
          Online
        </span>
      </div>

      {/* Chat Body */}
      <div className="mt-3 rounded-xl bg-[#ECE5DD] p-3.5 space-y-2.5">
        <div className="flex justify-end">
          <div className="max-w-[80%] rounded-xl rounded-tr-xs bg-[#DCF8C6] px-3 py-2 text-[11px] text-[#111827] shadow-2xs">
            Hi, what is the pricing for Pro Automation plan?
            <div className="mt-1 text-right text-[8px] text-[#64748B]">12:44 PM ✓✓</div>
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[85%] rounded-xl rounded-tl-xs bg-white px-3 py-2 text-[11px] text-[#111827] shadow-2xs">
            <div className="mb-1 inline-flex items-center gap-1 rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[8px] font-bold text-[#15803D]">
              AI Reply
            </div>
            <p className="leading-relaxed">
              Pro Automation is <span className="font-bold">₹2,999/month</span> with 1 Owner + 7
              Agents, Campaign Scheduler &amp; Custom Rules!
            </p>
            <div className="mt-1 text-right text-[8px] text-[#64748B]">12:44 PM ✓✓</div>
          </div>
        </div>
      </div>

      {/* Bottom Handoff Bar */}
      <div className="mt-3 flex items-center justify-between text-[10px] text-[#64748B]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
          <UserCheck className="h-3.5 w-3.5 text-[#16A34A]" />
          <span>Smart Human Handoff Ready</span>
        </span>
        <span className="font-bold text-[#16A34A]">0.8s avg reply</span>
      </div>
    </div>
  );
};
