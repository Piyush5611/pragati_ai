'use client';

import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Bot,
  MessageSquare,
  Users,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { Button } from '../components/ui/Button';
import { openDemoModal } from '../components/ui/BookDemoModal';

const values = [
  {
    icon: Zap,
    title: 'Speed Meets Simplicity',
    desc: 'Launch Official WhatsApp Business API campaigns, AI auto-replies, and CRM workflows in minutes — without engineering bottlenecks.',
  },
  {
    icon: Bot,
    title: 'Human-First AI Automation',
    desc: 'Our 24×7 AI Chat Agent handles routine queries, qualifies leads, and hands off complex conversations to your team seamlessly.',
  },
  {
    icon: ShieldCheck,
    title: 'Official Meta Compliance',
    desc: 'Built strictly on Meta’s Official WhatsApp Cloud API so your business number stays verified, secure, and ban-free.',
  },
];

const stats = [
  { value: '98%', label: 'WhatsApp Open Rate' },
  { value: '24×7', label: 'AI Agent Availability' },
  { value: '1,000', label: 'Free Monthly Service Msgs' },
  { value: '3×', label: 'Faster Lead Conversion' },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About Us — Pragati AI"
        description="Learn how Pragati AI empowers Indian and global businesses to automate WhatsApp marketing, customer support, and lead conversion."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4] via-white to-white py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16A34A]">
            <Sparkles className="h-3.5 w-3.5" />
            About Pragati AI
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1226]">
            Making Every WhatsApp Conversation{' '}
            <span className="text-[#16A34A]">Drive Growth</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-[#475569] leading-relaxed">
            Pragati AI is built by Kalaakchar to help modern businesses turn WhatsApp into their
            highest-converting channel — combining Official WhatsApp Business API broadcasts, AI
            auto-replies, and CRM automation in one clean platform.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button variant="primary" size="lg" onClick={openDemoModal}>
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" to="/pricing">
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-white py-10 border-b border-[#F1F5F9]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-center"
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#16A34A]">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#475569]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                Our Mission
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1226] leading-tight">
                Built for Businesses That Value Speed, Trust &amp; ROI
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Customers today expect instant replies on WhatsApp — not 24-hour email tickets.
                Pragati AI bridges the gap between high-volume marketing broadcasts and personal,
                intelligent 1-on-1 conversations.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-[#1E293B]">
                {[
                  'Official WhatsApp Business API with Blue Tick application support',
                  'Transparent per-message Meta rates with zero hidden markups',
                  'Dedicated onboarding & priority WhatsApp support for scaling teams',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="flex items-start gap-4 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all hover:border-[#25D366]/50 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#0B1226]">
                        {v.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
