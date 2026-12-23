'use client';

import React, { useState } from 'react';
import { Check, Info, BarChart3 } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

type BillingCycle = 'monthly' | 'quarterly' | 'yearly';

export const PricingPage: React.FC = () => {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  const getPrice = (monthly: number) => {
    if (monthly === 0) return '₹0';
    const discount = billing === 'quarterly' ? 0.95 : billing === 'yearly' ? 0.9 : 1;
    return `₹${Math.round(monthly * discount).toLocaleString('en-IN')}`;
  };

  const billingLabel =
    billing === 'monthly'
      ? 'Billed monthly'
      : billing === 'quarterly'
      ? 'Billed quarterly'
      : 'Billed yearly';

  const messageRates = [
    { label: 'Marketing', rate: '₹1.0185' },
    { label: 'Utility', rate: '₹0.1357' },
    { label: 'Authentication', rate: '₹0.1357' },
    { label: 'Service', rate: '₹0.1357' },
  ];

  const paidPlans = [
    {
      name: 'Starter Growth',
      subtitle: 'For growing teams',
      monthlyPrice: 1299,
      popular: false,
      features: [
        'Up to 2,500 Contacts',
        '10,000 WhatsApp Messages /mo',
        '15 Campaigns /mo',
        '3 Team Seats',
        '1 WhatsApp Number',
        'Scheduled & Recurring Broadcasts',
        'AI Copywriter (10/mo)',
        'Auto-Replies (5 Rules)',
        'Email Support',
      ],
    },
    {
      name: 'Pro Automation',
      subtitle: 'Most Popular for Scale',
      monthlyPrice: 2999,
      popular: true,
      features: [
        'Up to 15,000 Contacts',
        '75,000 WhatsApp Messages /mo',
        '50 Campaigns /mo',
        '10 Team Seats',
        '3 WhatsApp Numbers',
        'Scheduled & Recurring Broadcasts',
        'AI Copywriter (Unlimited)',
        'Auto-Replies (25 Rules)',
        'Webhooks & REST API',
        'Priority WhatsApp Support',
      ],
    },
    {
      name: 'Enterprise Scale',
      subtitle: 'For high-volume brands',
      monthlyPrice: 5999,
      popular: false,
      features: [
        'Up to 100,000 Contacts',
        '500,000 WhatsApp Messages /mo',
        '9999 Campaigns /mo',
        '50 Team Seats',
        '10 WhatsApp Numbers',
        'Scheduled & Recurring Broadcasts',
        'AI Copywriter (Unlimited)',
        'Auto-Replies (999 Rules)',
        'Webhooks & REST API',
        'Dedicated SLA & Manager',
      ],
    },
  ];

  return (
    <>
      <PageMeta
        title="Pricing — Pragati AI"
        description="Transparent WhatsApp Business API & AI Automation pricing with per-message rates."
      />

      <section className="relative overflow-hidden pt-20 pb-24 bg-gradient-to-b from-[#F2FDF6] via-[#F8FAFC] to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] bg-dot-grid"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pricing"
            title="Simple Plans. Transparent Per-Message Rates."
            description="Start free forever with WhatsApp Business API and scale your marketing & AI automation."
          />

          {/* Billing Cycle Toggle + Compare Plans */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] p-1">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-white text-[#0B1226] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B1226]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('quarterly')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billing === 'quarterly'
                    ? 'bg-white text-[#0B1226] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B1226]'
                }`}
              >
                <span>Quarterly</span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                  SAVE 5%
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billing === 'yearly'
                    ? 'bg-white text-[#0B1226] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B1226]'
                }`}
              >
                <span>Yearly</span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                  SAVE 10%
                </span>
              </button>
            </div>
          </div>

          {/* 4-Column Pricing Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 items-stretch">
            {/* Column 1: Free Forever */}
            <div className="relative flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-lg font-extrabold text-[#0B1226]">Free Forever</h3>
                  <Info className="h-3.5 w-3.5 text-[#94A3B8]" />
                </div>
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Free
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#16A34A]">
                WhatsApp API FREE for life
              </p>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-extrabold text-[#0B1226]">₹0</span>
                <span className="text-xs font-medium text-[#64748B]">Forever</span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">No card required</p>

              <div className="mt-5">
                <Button variant="primary" className="w-full" to="/contact">
                  Start for FREE
                </Button>
              </div>

              <div className="mt-6 border-t border-[#F1F5F9] pt-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  WHAT YOU GET
                </div>
                <ul className="mt-3.5 space-y-2.5 text-xs text-[#1E293B]">
                  {[
                    'Free WhatsApp Business API',
                    'Free WhatsApp Blue Tick Application',
                    'Run Meta Ads with 1,000 FREE Ad Credits',
                    '₹50 Free Conversation Credits',
                    '1,000 FREE Service Messages every month',
                    'Click-to-WhatsApp Ads Manager',
                    'Upload & manage unlimited contacts',
                    'Up to 10 Tags & 5 Custom Attributes',
                    'Create template messages',
                    'Live Chat Dashboard',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Columns 2, 3, 4: Starter Growth, Pro Automation, Enterprise Scale */}
            {paidPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? 'border-2 border-[#25D366] bg-gradient-to-b from-[#F0FDF4] via-white to-white text-[#0B1226] shadow-[0_20px_50px_-12px_rgba(37,211,102,0.22)]'
                    : 'border border-[#E2E8F0] bg-white text-[#0B1226] shadow-xs hover:border-[#25D366]/40 hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#25D366] px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    ★ MOST POPULAR
                  </span>
                )}
                <div className="flex items-center gap-1.5 pt-1">
                  <h3 className="font-display text-lg font-extrabold text-[#0B1226]">
                    {plan.name}
                  </h3>
                  <Info className="h-3.5 w-3.5 text-[#94A3B8]" />
                </div>
                <p className="mt-1 text-xs font-semibold text-[#16A34A]">
                  {plan.subtitle}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold text-[#0B1226]">
                    {getPrice(plan.monthlyPrice)}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    / month
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  {billingLabel}
                </p>

                <div className="mt-5">
                  <Button variant="primary" className="w-full" to="/contact">
                    Start for FREE
                  </Button>
                </div>

                {/* Per Message Rates Box */}
                <div
                  className={`mt-5 rounded-2xl border p-3.5 ${
                    plan.popular
                      ? 'border-[#BBF7D0] bg-white/90'
                      : 'border-[#DCFCE7] bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#16A34A]">
                    <span>PER MESSAGE RATES</span>
                    <Info className="h-3 w-3 text-[#94A3B8]" />
                  </div>
                  <div className="mt-2.5 space-y-1.5 text-xs">
                    {messageRates.map((r) => (
                      <div key={r.label} className="flex items-center justify-between">
                        <span className="text-[#475569]">{r.label}</span>
                        <span className="font-bold text-[#0B1226]">{r.rate}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2.5 border-t border-[#E2E8F0] pt-2 text-[10px] font-semibold text-[#16A34A] leading-snug">
                    First 1,000 Service messages every month are FREE
                  </p>
                </div>

                <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    FEATURES
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-[#1E293B]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add-ons */}
                <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    ADD-ONS
                  </div>
                  <ul className="mt-2.5 space-y-2 text-[11px] text-[#1E293B]">
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#16A34A] mt-0.5" />
                      <div>
                        <div className="font-semibold">AI Chat Agent</div>
                        <div className="text-[10px] text-[#64748B]">
                          ₹1,100/month • charged separately
                        </div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#16A34A] mt-0.5" />
                      <div>
                        <div className="font-semibold">Chatbot Flows</div>
                        <div className="text-[10px] text-[#64748B]">
                          ₹2,100/month • charged separately
                        </div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#16A34A] mt-0.5" />
                      <div>
                        <div className="font-semibold">Team Members</div>
                        <div className="text-[10px] text-[#64748B]">
                          ₹500/seat • charged separately
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Compare Plans Table */}
          <div id="compare" className="mt-20 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1226] text-center">
              Compare Plans
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] text-center">
              Everything you need to scale WhatsApp marketing &amp; AI automation.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                    <th className="py-3 pr-4 font-semibold">Feature</th>
                    <th className="py-3 px-4 font-bold text-[#0B1226]">Free Forever</th>
                    <th className="py-3 px-4 font-bold text-[#0B1226]">Starter Growth</th>
                    <th className="py-3 px-4 font-bold text-[#16A34A]">Pro Automation</th>
                    <th className="py-3 pl-4 font-bold text-[#0B1226]">Enterprise Scale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[#1E293B]">
                  {[
                    ['WhatsApp Business API', '✓', '✓', '✓', '✓'],
                    ['Broadcast Campaigns', 'Limited', '15 / mo', '50 / mo', '9,999 / mo'],
                    ['AI Agent 24×7 Auto-Replies', '—', '—', '✓', '✓'],
                    ['Automated Follow-up Flows', '—', 'Basic', 'Unlimited', 'Unlimited'],
                    ['CRM & Webhook Integrations', '—', '—', '✓', '✓'],
                    ['Dedicated Account Manager', '—', '—', '—', '✓'],
                  ].map(([feat, f1, f2, f3, f4]) => (
                    <tr key={feat} className="hover:bg-[#F8FAFC]">
                      <td className="py-3.5 pr-4 font-medium">{feat}</td>
                      <td className="py-3.5 px-4">{f1}</td>
                      <td className="py-3.5 px-4">{f2}</td>
                      <td className="py-3.5 px-4 font-semibold text-[#16A34A]">{f3}</td>
                      <td className="py-3.5 pl-4">{f4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingPage;
