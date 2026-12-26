'use client';

import React from 'react';
import { Search, Filter, CheckCircle2, Clock, Sparkles, UserCheck } from 'lucide-react';

const detectedLeads = [
  {
    name: 'Aarav Mehta',
    phone: '+91 98765 43210',
    keyword: 'PRICE',
    status: 'Hot Lead',
    statusBg: 'bg-[#DCFCE7] text-[#16A34A]',
    assignee: 'Priya S.',
    time: '2 min ago',
  },
  {
    name: 'Neha Kapoor',
    phone: '+91 98112 34567',
    keyword: 'DEMO',
    status: 'Qualified',
    statusBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    assignee: 'Rahul K.',
    time: '14 min ago',
  },
  {
    name: 'Rohan Verma',
    phone: '+91 99887 76655',
    keyword: 'OFFER',
    status: 'Follow-up',
    statusBg: 'bg-[#FEF3C7] text-[#B45309]',
    assignee: 'Ananya M.',
    time: '32 min ago',
  },
  {
    name: 'Simran Kaur',
    phone: '+91 97654 32109',
    keyword: 'BROCHURE',
    status: 'Hot Lead',
    statusBg: 'bg-[#DCFCE7] text-[#16A34A]',
    assignee: 'Priya S.',
    time: '1 hr ago',
  },
  {
    name: 'Vikram Joshi',
    phone: '+91 96543 21098',
    keyword: 'BOOKING',
    status: 'Qualified',
    statusBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    assignee: 'Rahul K.',
    time: '2 hrs ago',
  },
];

export const LeadDetectionMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-[#0B1226]">Detected Leads (5)</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
            <Sparkles className="h-2.5 w-2.5" />
            Auto-Captured
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[10px] text-[#94A3B8]">
            <Search className="h-3 w-3" />
            <span>Search leads...</span>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#475569]">
            <Filter className="h-3 w-3" />
            <span>All Status</span>
          </div>
        </div>
      </div>

      {/* Table Header */}
      <div className="mt-3 grid grid-cols-12 gap-2 px-2 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#64748B]">
        <div className="col-span-4">Lead Name</div>
        <div className="col-span-3">Keyword</div>
        <div className="col-span-3">Status</div>
        <div className="col-span-2 text-right">Assigned</div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-[#F1F5F9]">
        {detectedLeads.map((lead) => (
          <div
            key={lead.name}
            className="grid grid-cols-12 items-center gap-2 px-2 py-2.5 text-[11px] hover:bg-[#F8FAFC] rounded-lg transition-colors"
          >
            <div className="col-span-4 min-w-0">
              <div className="font-bold text-[#0B1226] truncate">{lead.name}</div>
              <div className="text-[9px] text-[#64748B] truncate">{lead.phone}</div>
            </div>
            <div className="col-span-3">
              <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[9px] font-bold text-[#334155]">
                {lead.keyword}
              </span>
            </div>
            <div className="col-span-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${lead.statusBg}`}
              >
                {lead.status === 'Follow-up' ? (
                  <Clock className="h-2.5 w-2.5" />
                ) : (
                  <CheckCircle2 className="h-2.5 w-2.5" />
                )}
                {lead.status}
              </span>
            </div>
            <div className="col-span-2 text-right">
              <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#334155]">
                <UserCheck className="h-3 w-3 text-[#16A34A]" />
                <span className="truncate">{lead.assignee}</span>
              </div>
              <div className="text-[8px] text-[#94A3B8]">{lead.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
