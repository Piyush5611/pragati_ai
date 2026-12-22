'use client';

import React, { useState } from 'react';
import { Users, Tag, Search } from 'lucide-react';

const sampleContacts = [
  { name: 'Aarav Mehta', group: 'VIP Customers', label: 'Repeat Buyer' },
  { name: 'Priya Sharma', group: 'New Leads', label: 'Demo Requested' },
  { name: 'Rohan Verma', group: 'Newsletter', label: 'Engaged' },
  { name: 'Neha Kapoor', group: 'VIP Customers', label: 'High Intent' },
];

export const ContactsMockup: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const groups = ['All', 'VIP Customers', 'New Leads', 'Newsletter'];

  const filtered =
    filter === 'All'
      ? sampleContacts
      : sampleContacts.filter((c) => c.group === filter);

  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-lg shadow-[#101B35]/5 space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A]">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#101B35]">
              Contact & Audience Directory
            </div>
            <div className="text-xs text-[#64748B]">Illustrative sample data</div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#E5EAF2] bg-[#FAFBFD] px-2.5 py-1 text-xs text-[#64748B]">
          <Search className="h-3.5 w-3.5" />
          <span>Search contacts...</span>
        </div>
      </div>

      {/* Segment Pills */}
      <div className="flex flex-wrap gap-1.5">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setFilter(g)}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              filter === g
                ? 'bg-[#16A34A] text-white'
                : 'bg-[#F0FDF4] text-[#64748B] hover:text-[#101B35]'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="divide-y divide-[#E5EAF2] rounded-xl border border-[#E5EAF2]">
        {filtered.map((contact) => (
          <div
            key={contact.name}
            className="flex items-center justify-between px-3.5 py-2.5 text-xs"
          >
            <div>
              <div className="font-semibold text-[#101B35]">{contact.name}</div>
              <div className="text-[11px] text-[#64748B]">{contact.group}</div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-medium text-[#16A34A]">
              <Tag className="h-3 w-3" />
              {contact.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
