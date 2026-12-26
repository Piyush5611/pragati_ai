'use client';

import React from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';

const detectedLeads = [
  {
    initials: 'AM',
    avatarBg: 'bg-[#DCFCE7] text-[#15803D]',
    name: 'Aarav Mehta',
    phone: '+91 98765 43210',
    keyword: 'PRICE',
    status: 'New Lead',
    statusBg: 'bg-[#DCFCE7] text-[#15803D]',
    assignee: 'Priya Sharma',
    date: '26 Dec 2026',
  },
  {
    initials: 'NK',
    avatarBg: 'bg-[#E0E7FF] text-[#3730A3]',
    name: 'Neha Kapoor',
    phone: '+91 98112 34567',
    keyword: 'DEMO',
    status: 'Contacted',
    statusBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    assignee: 'Rahul Kumar',
    date: '26 Dec 2026',
  },
  {
    initials: 'RV',
    avatarBg: 'bg-[#FEF3C7] text-[#B45309]',
    name: 'Rohan Verma',
    phone: '+91 99887 76655',
    keyword: 'OFFER',
    status: 'Pending',
    statusBg: 'bg-[#FEF3C7] text-[#B45309]',
    assignee: 'Ananya M.',
    date: '25 Dec 2026',
  },
  {
    initials: 'SK',
    avatarBg: 'bg-[#F3E8FF] text-[#6B21A8]',
    name: 'Simran Kaur',
    phone: '+91 97654 32109',
    keyword: 'BROCHURE',
    status: 'New Lead',
    statusBg: 'bg-[#DCFCE7] text-[#15803D]',
    assignee: 'Priya Sharma',
    date: '25 Dec 2026',
  },
  {
    initials: 'VJ',
    avatarBg: 'bg-[#F1F5F9] text-[#334155]',
    name: 'Vikram Joshi',
    phone: '+91 96543 21098',
    keyword: 'BOOKING',
    status: 'Contacted',
    statusBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    assignee: 'Rahul Kumar',
    date: '24 Dec 2026',
  },
];

export const LeadDetectionMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
        <div className="text-xs font-bold text-[#0F172A]">Detected Leads (5)</div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[10px] text-[#94A3B8]">
            <Search className="h-3 w-3" />
            <span>Search leads...</span>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[10px] font-medium text-[#334155]">
            <Filter className="h-3 w-3 text-[#64748B]" />
            <span>All Status</span>
            <ChevronDown className="h-3 w-3 text-[#64748B]" />
          </div>
        </div>
      </div>

      {/* Table Header */}
      <div className="mt-2.5 grid grid-cols-12 gap-2 px-2 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#64748B]">
        <div className="col-span-4">Lead Name</div>
        <div className="col-span-2">Keyword</div>
        <div className="col-span-3">Status</div>
        <div className="col-span-3 text-right">Assigned To</div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-[#F1F5F9]">
        {detectedLeads.map((lead) => (
          <div
            key={lead.name}
            className="grid grid-cols-12 items-center gap-2 px-2 py-2.5 text-[11px] hover:bg-[#F8FAFC] transition-colors"
          >
            <div className="col-span-4 flex items-center gap-2 min-w-0">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${lead.avatarBg}`}
              >
                {lead.initials}
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-[#0F172A] truncate">{lead.name}</div>
                <div className="text-[9px] text-[#64748B] truncate">{lead.phone}</div>
              </div>
            </div>
            <div className="col-span-2">
              <span className="inline-block rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[9px] font-medium text-[#334155]">
                {lead.keyword}
              </span>
            </div>
            <div className="col-span-3">
              <span
                className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-semibold ${lead.statusBg}`}
              >
                {lead.status}
              </span>
            </div>
            <div className="col-span-3 text-right">
              <div className="text-[10px] font-medium text-[#0F172A] truncate">
                {lead.assignee}
              </div>
              <div className="text-[9px] text-[#64748B]">{lead.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
