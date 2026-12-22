'use client';

import React, { useState } from 'react';
import { Search, Layers } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';

const categories = ['All', 'CRM', 'E-commerce', 'Support', 'Automation'];

const integrations = [
  {
    name: 'CRM Connector (Placeholder)',
    category: 'CRM',
    status: 'Planned',
    desc: 'Sync WhatsApp leads and conversation logs with your CRM.',
  },
  {
    name: 'E-commerce Storefront (Placeholder)',
    category: 'E-commerce',
    status: 'Planned',
    desc: 'Trigger order and shipping notifications automatically.',
  },
  {
    name: 'Helpdesk & Ticketing (Placeholder)',
    category: 'Support',
    status: 'Planned',
    desc: 'Route escalated WhatsApp chats to your support desk.',
  },
  {
    name: 'Webhook & API Bridge (Placeholder)',
    category: 'Automation',
    status: 'Configurable',
    desc: 'Connect custom internal workflows using webhooks.',
  },
  {
    name: 'Lead Form Sync (Placeholder)',
    category: 'CRM',
    status: 'Planned',
    desc: 'Send instant WhatsApp welcomes when a web form is submitted.',
  },
  {
    name: 'Payment Notifications (Placeholder)',
    category: 'E-commerce',
    status: 'Planned',
    desc: 'Share payment confirmations and receipts on WhatsApp.',
  },
];

export const IntegrationsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = integrations.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <PageMeta
        title="Integrations — Pragati AI"
        description="Explore Pragati AI's planned and configurable integrations directory for CRM, e-commerce, support, and automation."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="Integrations Directory"
            title="Connect Your Business Communication Ecosystem"
            description="Browse integration placeholders below. Availability depends on your plan and onboarding setup."
          />

          {/* Search & Filters */}
          <div className="mt-10 mx-auto max-w-2xl space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search integrations..."
                aria-label="Search integrations"
                className="w-full rounded-xl border border-[#E5EAF2] bg-white py-3 pl-11 pr-4 text-sm text-[#111827] placeholder:text-[#64748B] focus:border-[#16A34A] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-white border border-[#E5EAF2] text-[#64748B] hover:text-[#101B35]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
                      <Layers className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-semibold text-[#16A34A]">
                      {item.status}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#101B35]">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E5EAF2] text-xs font-medium text-[#64748B]">
                  Category: {item.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default IntegrationsPage;

