'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, CheckCircle2, AlertCircle, Mail, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { openDemoModal } from '../components/ui/BookDemoModal';

const sections = [
  {
    id: 'acceptance-of-terms',
    num: '01',
    title: 'Acceptance of Terms',
    content: [
      'By accessing or using Pragati AI (operated by Kalaakchar), including our website, Official WhatsApp Business API platform, AI Chat Agent, Chatbot Flows, and integrations, you agree to be bound by these Terms & Conditions.',
    ],
  },
  {
    id: 'whatsapp-api-compliance',
    num: '02',
    title: 'WhatsApp Business API & Acceptable Use',
    content: [
      'You agree to use Pragati AI strictly in compliance with Meta’s WhatsApp Business Messaging Policy, Commerce Policy, and applicable anti-spam laws. You must obtain explicit user opt-in before sending Marketing or Utility broadcast campaigns.',
      'Sending unsolicited bulk spam, phishing, illegal content, or prohibited goods/services may result in immediate suspension by Meta or Pragati AI without refund.',
    ],
  },
  {
    id: 'plans-billing-rates',
    num: '03',
    title: 'Subscription Plans, Add-ons & Per-Message Rates',
    content: [
      'Pragati AI offers a Free Forever plan as well as paid subscription tiers (Starter Growth, Pro Automation, and Enterprise Scale) billed Monthly, Quarterly (5% off), or Yearly (10% off) in INR.',
      'Meta conversation charges apply separately per delivered message (Marketing ₹1.0185, Utility ₹0.1357, Authentication ₹0.1357, Service ₹0.1357; first 1,000 Service messages every month are free). Optional add-ons such as AI Chat Agent (₹1,100/mo), Chatbot Flows (₹2,100/mo), and extra Team Members (₹500/seat) are billed separately.',
    ],
  },
  {
    id: 'ai-agent-automation',
    num: '04',
    title: 'AI Agent & Automation Responsibility',
    content: [
      'Our AI Chat Agent, AI Copywriter, and Automated Follow-up Flows are designed to assist your team. You remain responsible for reviewing automated templates, configuring accurate business rules, and ensuring compliance with your industry regulations.',
    ],
  },
  {
    id: 'uptime-integrations',
    num: '05',
    title: 'Service Availability & Third-Party Integrations',
    content: [
      'We strive for high availability across all Pragati AI services. However, message delivery and webhook latency also depend on Meta’s WhatsApp Cloud API and third-party CRM/e-commerce platforms you connect.',
    ],
  },
  {
    id: 'intellectual-property',
    num: '06',
    title: 'Intellectual Property',
    content: [
      'All Pragati AI software, UI designs, trademarks, and documentation belong to Kalaakchar. You retain full ownership of your customer contact lists, message templates, and business data uploaded to the platform.',
    ],
  },
  {
    id: 'governing-law',
    num: '07',
    title: 'Limitation of Liability & Governing Law',
    content: [
      'To the maximum extent permitted by law, Pragati AI shall not be liable for indirect, incidental, or consequential damages arising from third-party API downtime or account restrictions imposed by Meta. These Terms are governed by the laws of India.',
    ],
  },
];

export const TermsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Terms & Conditions — Pragati AI"
        description="Read the Terms & Conditions governing the use of Pragati AI, Official WhatsApp Business API, subscriptions, and per-message rates."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4] via-white to-white py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16A34A]">
            <FileText className="h-3.5 w-3.5" />
            Legal &amp; Service Terms
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1226]">
            Terms &amp; Conditions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#475569] leading-relaxed">
            Clear, transparent terms for using Pragati AI’s WhatsApp Business API, broadcast
            campaigns, AI Agent automation, and subscription plans.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[#64748B]">
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5">
              Last Updated: December 2026
            </span>
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5">
              Governed by Laws of India
            </span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                    On This Page
                  </h2>
                  <nav className="mt-4 space-y-1.5">
                    {sections.map((s) => (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#F0FDF4] hover:text-[#16A34A]"
                      >
                        <span className="text-[10px] font-extrabold text-[#16A34A]">{s.num}</span>
                        <span>{s.title}</span>
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-6">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0B1226]">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                    <span>Meta Policy Reminder</span>
                  </div>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                    Always collect explicit customer opt-in before sending WhatsApp marketing
                    broadcasts to maintain high quality ratings.
                  </p>
                </div>
              </div>
            </aside>

            {/* Content Cards */}
            <div className="lg:col-span-8 space-y-6">
              {sections.map((s) => (
                <article
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-24 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-xs font-extrabold text-[#16A34A]">
                      {s.num}
                    </span>
                    <h2 className="font-display text-xl font-extrabold text-[#0B1226]">
                      {s.title}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-[#475569] leading-relaxed">
                    {s.content.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Bottom CTA */}
              <div className="rounded-3xl border border-[#BBF7D0] bg-gradient-to-r from-[#F0FDF4] to-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#0B1226]">
                    Need clarification on our terms?
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                    Reach out to our team for enterprise SLAs or custom billing questions.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0B1226] hover:border-[#25D366] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#16A34A]" />
                    <span>Contact Us</span>
                  </Link>
                  <button
                    type="button"
                    onClick={openDemoModal}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#16A34A] transition-colors cursor-pointer"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsPage;
