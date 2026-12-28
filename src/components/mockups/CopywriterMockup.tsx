'use client';

import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const CopywriterMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#F1F5F9]">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-bold text-[#0F172A]">AI Copywriter</div>
            <div className="text-[9px] text-[#64748B]">Campaign Message Generator</div>
          </div>
        </div>
        <span className="rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[9px] font-bold text-[#16A34A] border border-[#DCFCE7]">
          Tone: Festive
        </span>
      </div>

      {/* Prompt */}
      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-[10px] text-[#475569]">
        <span className="font-bold text-[#0F172A]">Prompt:</span> Write a 20% OFF WhatsApp offer
      </div>

      {/* Generated Output */}
      <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4]/60 p-3">
        <div className="text-[9px] font-bold uppercase tracking-wider text-[#15803D] mb-1">
          Generated WhatsApp Copy
        </div>
        <p className="text-[11px] text-[#0F172A] leading-relaxed">
          🎉 <span className="font-bold">Festive Flash Sale!</span> Enjoy{' '}
          <span className="font-bold text-[#16A34A]">20% OFF</span> on your order today. Reply{' '}
          <span className="rounded bg-white px-1 font-bold text-[#15803D]">OFFER</span> to claim!
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between rounded-xl bg-[#25D366] px-3 py-2 text-[10px] font-bold text-white">
        <span>Use This Campaign Copy</span>
        <CheckCircle2 className="h-3.5 w-3.5 text-white" />
      </div>
    </div>
  );
};
