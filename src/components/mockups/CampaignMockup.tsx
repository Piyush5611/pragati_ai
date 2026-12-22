'use client';

import React, { useState } from 'react';
import { Calendar, Users, Send, CheckCircle2 } from 'lucide-react';

const audiences = ['All Subscribers', 'New Leads', 'Repeat Customers'];

export const CampaignMockup: React.FC = () => {
  const [selectedAudience, setSelectedAudience] = useState(audiences[0]);

  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-lg shadow-[#101B35]/5 space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A]">
            <Send className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#101B35]">
              Create WhatsApp Campaign
            </div>
            <div className="text-xs text-[#64748B]">Campaign Builder</div>
          </div>
        </div>
        <span className="rounded-full bg-[#F0FDF4] px-2.5 py-1 text-xs font-semibold text-[#16A34A]">
          Draft
        </span>
      </div>

      {/* Audience Selection */}
      <div>
        <label className="text-xs font-semibold text-[#101B35] flex items-center gap-1.5 mb-2">
          <Users className="h-3.5 w-3.5 text-[#16A34A]" />
          Select Target Audience
        </label>
        <div className="flex flex-wrap gap-2">
          {audiences.map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setSelectedAudience(aud)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                selectedAudience === aud
                  ? 'border-[#16A34A] bg-[#F0FDF4] text-[#16A34A]'
                  : 'border-[#E5EAF2] bg-white text-[#64748B] hover:text-[#101B35]'
              }`}
            >
              {aud}
            </button>
          ))}
        </div>
      </div>

      {/* Message Preview */}
      <div className="rounded-xl border border-[#E5EAF2] bg-[#F0FDF4] p-4 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
          WhatsApp Message Preview ({selectedAudience})
        </div>
        <div className="rounded-xl bg-white p-3.5 text-xs text-[#111827] shadow-xs space-y-2">
          <p className="leading-relaxed">
            Hello! We have an exclusive update for our{' '}
            <span className="font-semibold text-[#16A34A]">{selectedAudience}</span>.
            Explore our latest offerings and reply anytime if you have questions.
          </p>
          <div className="inline-block rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] px-3 py-1 text-[11px] font-semibold text-[#16A34A]">
            View Details
          </div>
        </div>
      </div>

      {/* Schedule Footer */}
      <div className="flex items-center justify-between pt-1 text-xs text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-[#16A34A]" />
          Scheduled: Tomorrow, 10:00 AM
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Ready to Send
        </span>
      </div>
    </div>
  );
};
