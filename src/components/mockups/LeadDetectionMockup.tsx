'use client';

import React, { useEffect, useState } from 'react';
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
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % detectedLeads.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const cursorPositions = [
    'top-[98px] left-[45%]',
    'top-[144px] left-[62%]',
    'top-[190px] left-[38%]',
    'top-[236px] left-[58%]',
    'top-[282px] left-[48%]',
  ];

  return (
    <div className="relative rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* Animated Mouse Cursor */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 transition-all duration-700 ease-in-out ${cursorPositions[activeIndex]}`}
      >
        <svg
          className="h-6 w-6 drop-shadow-md"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 2L20 12.5L12.5 14.5L9.5 21.5L4 2Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
        <div className="flex items-center gap-2">
          <div className="text-xs font-bold text-[#0F172A]">Detected Leads (5)</div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[9px] font-semibold text-[#16A34A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-ping" />
            Live
          </span>
        </div>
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

      <div className="mt-2.5 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[9px] font-semibold uppercase tracking-wider text-[#64748B]">
              <th className="py-1.5 pr-2 font-semibold">Lead Name</th>
              <th className="py-1.5 px-2 font-semibold">Keyword</th>
              <th className="py-1.5 px-2 font-semibold">Status</th>
              <th className="py-1.5 pl-2 text-right font-semibold">Assigned To</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {detectedLeads.map((lead, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
              <tr
                key={lead.name}
                className={`text-[11px] transition-all duration-500 ${
                  isHighlighted ? 'bg-[#F0FDF4]/80' : 'hover:bg-[#F8FAFC]'
                }`}
              >
                <td className="py-2.5 pr-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${lead.avatarBg}`}
                    >
                      {lead.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#0F172A] whitespace-nowrap">
                        {lead.name}
                      </div>
                      <div className="text-[9px] text-[#64748B] whitespace-nowrap">
                        {lead.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-2">
                  <span className="inline-block whitespace-nowrap rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[9px] font-medium text-[#334155]">
                    {lead.keyword}
                  </span>
                </td>
                <td className="py-2.5 px-2">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-semibold ${lead.statusBg}`}
                  >
                    {lead.status}
                  </span>
                </td>
                <td className="py-2.5 pl-2 text-right">
                  <div className="text-[10px] font-medium text-[#0F172A] whitespace-nowrap">
                    {lead.assignee}
                  </div>
                  <div className="text-[9px] text-[#64748B] whitespace-nowrap">{lead.date}</div>
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
