'use client';

import React, { useEffect, useState } from 'react';
import { Search, Filter, ChevronDown, ArrowLeft, MessageSquare, UserCheck, Tag } from 'lucide-react';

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
    campaign: 'Festive Offer - Noida',
    message: 'Hi, please share the final price and payment plan for 3BHK.',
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
    campaign: 'Product Launch Demo',
    message: 'Can we schedule a quick live demo tomorrow at 4 PM?',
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
    campaign: 'Weekend Flash Sale',
    message: 'Is the 20% festive offer still valid today?',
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
    campaign: 'Aarya Heights - Site Visit',
    message: 'Please send the floor plan brochure on WhatsApp.',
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
    campaign: 'Commercial Spaces - GN',
    message: 'Interested in booking a site visit this Saturday.',
  },
];

const campaignTemplates = [
  {
    campaign: 'Festive Offer - Noida',
    template: 'festive_offer_v2',
    assignedTo: 'Priya Sharma',
    status: 'Active',
  },
  {
    campaign: 'Aarya Heights - Site Visit',
    template: 'site_visit_invite',
    assignedTo: 'Rahul Kumar',
    status: 'Active',
  },
  {
    campaign: 'Weekend Flash Sale',
    template: 'flash_sale_alert',
    assignedTo: 'Ananya M.',
    status: 'Completed',
  },
];

export const LeadDetectionMockup: React.FC = () => {
  const [second, setSecond] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecond((prev) => (prev + 1) % 20);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 0-6s: Scene 1 (Leads Table), 7-11s: Scene 2 (Template & Campaign), 12-19s: Scene 3 (Lead Details)
  const scene = second < 7 ? 1 : second < 12 ? 2 : 3;
  const activeRow = second % detectedLeads.length;
  const selectedLead = detectedLeads[0];

  const cursorPositions = [
    'top-[98px] left-[45%]',
    'top-[144px] left-[62%]',
    'top-[190px] left-[38%]',
    'top-[236px] left-[58%]',
    'top-[282px] left-[48%]',
  ];

  const sceneCursor =
    scene === 1
      ? cursorPositions[activeRow]
      : scene === 2
      ? 'top-[135px] left-[55%]'
      : 'top-[175px] left-[68%]';

  return (
    <div className="relative rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs overflow-hidden">
      {/* Animated Mouse Cursor */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 transition-all duration-700 ease-in-out ${sceneCursor}`}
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

      {/* Scene 1: 0s - 7s Detected Leads Table */}
      {scene === 1 && (
        <div>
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
                {detectedLeads.map((lead, idx) => (
                  <tr
                    key={lead.name}
                    className={`text-[11px] transition-colors duration-300 ${
                      idx === activeRow ? 'bg-[#F0FDF4]/80' : 'hover:bg-[#F8FAFC]'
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Scene 2: 7s - 12s Template, Campaign Name & Assigned To */}
      {scene === 2 && (
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="text-xs font-bold text-[#0F172A]">Campaigns &amp; Templates</div>
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[9px] font-semibold text-[#15803D]">
              Auto-Routing Active
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[9px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <th className="py-1.5 pr-2 font-semibold">Campaign Name</th>
                  <th className="py-1.5 px-2 font-semibold">Template Used</th>
                  <th className="py-1.5 pl-2 text-right font-semibold">Assigned To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {campaignTemplates.map((item, idx) => (
                  <tr
                    key={item.campaign}
                    className={`text-[11px] ${idx === 0 ? 'bg-[#F0FDF4]/80' : ''}`}
                  >
                    <td className="py-3 pr-2 font-semibold text-[#0F172A] whitespace-nowrap">
                      {item.campaign}
                    </td>
                    <td className="py-3 px-2">
                      <span className="inline-block whitespace-nowrap rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[9px] font-medium text-[#334155]">
                        {item.template}
                      </span>
                    </td>
                    <td className="py-3 pl-2 text-right font-medium text-[#15803D] whitespace-nowrap">
                      {item.assignedTo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Scene 3: 12s - 20s Lead Details View */}
      {scene === 3 && (
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <ArrowLeft className="h-3.5 w-3.5 text-[#64748B]" />
              <span>Lead Details</span>
            </div>
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[9px] font-semibold text-[#15803D]">
              {selectedLead.status}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-xs font-bold text-[#15803D]">
              {selectedLead.initials}
            </span>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">{selectedLead.name}</div>
              <div className="text-[11px] text-[#64748B]">{selectedLead.phone}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-[11px]">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
              <div className="flex items-center gap-1 text-[9px] font-semibold uppercase text-[#64748B]">
                <Tag className="h-3 w-3 text-[#16A34A]" />
                <span>Matched Keyword</span>
              </div>
              <div className="mt-1 font-bold text-[#0F172A]">{selectedLead.keyword}</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
              <div className="flex items-center gap-1 text-[9px] font-semibold uppercase text-[#64748B]">
                <UserCheck className="h-3 w-3 text-[#16A34A]" />
                <span>Assigned To</span>
              </div>
              <div className="mt-1 font-bold text-[#0F172A]">{selectedLead.assignee}</div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#15803D]">
              <MessageSquare className="h-3 w-3" />
              <span>Incoming WhatsApp Message ({selectedLead.campaign})</span>
            </div>
            <p className="mt-1 text-[11px] text-[#1E293B] leading-relaxed">
              &ldquo;{selectedLead.message}&rdquo;
            </p>
          </div>
        </div>
      )}

      {/* 20s Video Timeline Indicator */}
      <div className="mt-3 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[9px] font-semibold text-[#64748B]">
        <span>
          {scene === 1
            ? '01. Detecting Leads'
            : scene === 2
            ? '02. Campaign & Template'
            : '03. Lead Details'}
        </span>
        <span>00:{String(second).padStart(2, '0')} / 00:20</span>
      </div>
    </div>
  );
};
