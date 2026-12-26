'use client';

import React, { useState } from 'react';
import { CheckCircle2, Plus, Phone, ShieldCheck, ArrowRightLeft } from 'lucide-react';

const accounts = [
  {
    id: 'sales',
    name: 'Pragati Store — Sales',
    number: '+91 86014 67210',
    quality: 'High Quality',
    messages: '18,420 / mo',
    status: 'Connected',
  },
  {
    id: 'support',
    name: 'Pragati Support Desk',
    number: '+91 98765 43210',
    quality: 'High Quality',
    messages: '12,150 / mo',
    status: 'Connected',
  },
  {
    id: 'alerts',
    name: 'Pragati VIP Alerts',
    number: '+91 98112 34567',
    quality: 'Verified',
    messages: '6,890 / mo',
    status: 'Connected',
  },
];

export const MultiAccountMockup: React.FC = () => {
  const [selectedId, setSelectedId] = useState('sales');

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
        <div>
          <div className="text-xs font-bold text-[#0F172A]">Connected WhatsApp Numbers (3)</div>
          <div className="text-[10px] text-[#64748B]">Official Meta Cloud API Connections</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1 text-[10px] font-bold text-white shadow-2xs">
          <Plus className="h-3 w-3" />
          <span>Connect Number</span>
        </span>
      </div>

      {/* Account List */}
      <div className="mt-3 space-y-2.5">
        {accounts.map((acc) => {
          const isSelected = acc.id === selectedId;
          return (
            <button
              key={acc.id}
              type="button"
              onClick={() => setSelectedId(acc.id)}
              className={`w-full text-left flex items-center justify-between gap-3 rounded-xl border p-3 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#25D366] bg-[#F0FDF4]/70 shadow-2xs'
                  : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isSelected ? 'bg-[#25D366] text-white' : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#0F172A] truncate">{acc.name}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1D9BF0]" />
                  </div>
                  <div className="text-[10px] text-[#64748B]">{acc.number}</div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#15803D]">
                  <ShieldCheck className="h-2.5 w-2.5" />
                  {acc.quality}
                </span>
                <div className="mt-1 text-[9px] font-medium text-[#64748B]">{acc.messages}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Switcher */}
      <div className="mt-3 pt-2.5 border-t border-[#F1F5F9] flex items-center justify-between text-[10px] text-[#64748B]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
          <ArrowRightLeft className="h-3 w-3 text-[#16A34A]" />
          <span>Active Workspace:</span>
          <span className="font-bold text-[#16A34A]">
            {accounts.find((a) => a.id === selectedId)?.name}
          </span>
        </span>
        <span className="font-semibold text-[#16A34A]">All Synced</span>
      </div>
    </div>
  );
};
