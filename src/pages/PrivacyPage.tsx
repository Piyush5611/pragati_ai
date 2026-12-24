'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Database, Bot, Globe, Mail, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { openDemoModal } from '../components/ui/BookDemoModal';

const sections = [
  {
    id: 'information-we-collect',
    num: '01',
    title: 'Information We Collect',
    content: [
      'When you visit Pragati AI, book a live demo, or create an account, we collect information you directly provide such as your full name, work email address, WhatsApp/phone number, company name, and monthly messaging volume.',
      'When you use the Pragati AI platform, we process customer contact lists (names, phone numbers, tags, and custom attributes), message templates, broadcast campaign logs, AI Agent conversation transcripts, and webhook/CRM integration payloads.',
    ],
  },
  {
    id: 'how-we-use-data',
    num: '02',
    title: 'How We Use Your Information',
    content: [
      'We use your information to provision and operate your Official WhatsApp Business API account, deliver scheduled and recurring broadcast campaigns, power 24×7 AI Agent auto-replies and chatbot flows, and sync leads with your connected CRMs.',
      'We also use aggregated, non-identifying analytics to monitor delivery rates, prevent spam or policy violations, and improve platform reliability and AI response accuracy.',
    ],
  },
  {
    id: 'whatsapp-meta-compliance',
    num: '03',
    title: 'WhatsApp Business API & Meta Compliance',
    content: [
      'Pragati AI operates on the Official WhatsApp Business Platform provided by Meta. Message delivery, template approvals, Blue Tick verification applications, and Click-to-WhatsApp Ads Manager integrations are subject to Meta’s WhatsApp Business Messaging Policy and Privacy Policy.',
      'We never sell, rent, or use your end-customer WhatsApp contact lists to market third-party products or train public AI models.',
    ],
  },
  {
    id: 'ai-agent-data',
    num: '04',
    title: 'AI Agent & Automated Conversations',
    content: [
      'Our AI Chat Agent and AI Copywriter process conversation context solely to generate relevant replies and campaign copy for your workspace. Your business knowledge base, FAQs, and customer chat histories remain isolated to your account.',
    ],
  },
  {
    id: 'data-security',
    num: '05',
    title: 'Data Security & Retention',
    content: [
      'All data transmitted between your browser, Pragati AI servers, and Meta’s Cloud API is encrypted in transit using TLS 1.2+ and encrypted at rest. Access to production systems is strictly role-based and audited.',
      'We retain your account and campaign data for as long as your account is active or as required to comply with legal, tax, and billing obligations. You may request export or deletion of your workspace data at any time.',
    ],
  },
  {
    id: 'your-rights',
    num: '06',
    title: 'Your Privacy Rights',
    content: [
      'You have the right to access, correct, export, or request deletion of your personal and business data. You can also manage team member permissions, revoke webhook/API tokens, or opt out of marketing communications at any time.',
    ],
  },
  {
    id: 'contact-privacy',
    num: '07',
    title: 'Contact Us',
    content: [
      'If you have any questions about this Privacy Policy, data processing, or security practices, please reach out to our team via the Contact page or email us directly.',
    ],
  },
];

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Privacy Policy — Pragati AI"
        description="Learn how Pragati AI collects, protects, and processes your data across Official WhatsApp Business API, AI Agent, and CRM workflows."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4] via-white to-white py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16A34A]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Privacy &amp; Data Protection
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1226]">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#475569] leading-relaxed">
            Your trust is foundational to Pragati AI. Here is how we safeguard your business data,
            WhatsApp Business API conversations, and customer contacts.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[#64748B]">
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5">
              Last Updated: December 2026
            </span>
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5">
              Official WhatsApp Business API Compliant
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
                    <Lock className="h-4 w-4 text-[#16A34A]" />
                    <span>Zero Data Selling</span>
                  </div>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                    Pragati AI never sells your contact lists or uses your private WhatsApp chats to
                    train public AI models.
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
                    Have questions about data privacy?
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                    Talk to our team or schedule a live walkthrough of Pragati AI.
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

export default PrivacyPage;
