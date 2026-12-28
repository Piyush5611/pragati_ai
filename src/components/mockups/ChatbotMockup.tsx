'use client';

import React, { useEffect, useState } from 'react';
import { Bot, CheckCircle2, UserCheck } from 'lucide-react';

const chatScenarios = [
  {
    keyword: 'PRICE',
    userMsg: 'PRICE — What is the cost of Pro Automation?',
    aiReply: 'Pro Automation is ₹2,999/month with 1 Owner + 7 Agents, Campaign Scheduler & Custom Rules!',
    time: '12:44 PM',
  },
  {
    keyword: 'OFFER',
    userMsg: 'OFFER — Any discount on yearly billing?',
    aiReply: 'Yes! Save 10% on Yearly plans + get 1,000 FREE Service messages every month.',
    time: '12:46 PM',
  },
  {
    keyword: 'DEMO',
    userMsg: 'DEMO — Can I see a live walkthrough?',
    aiReply: 'Sure! Click "Book a Demo" anytime and our specialist will schedule your 1-on-1 session.',
    time: '12:48 PM',
  },
  {
    keyword: 'MENU',
    userMsg: 'MENU — Do you support Restaurants & Cafes?',
    aiReply: 'Yes! Automate table bookings, digital menu sharing, and WhatsApp order updates.',
    time: '12:50 PM',
  },
];

export const ChatbotMockup: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % chatScenarios.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const current = chatScenarios[activeIndex];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      {/* WhatsApp Bot Header */}
      <div className="flex items-center justify-between rounded-xl bg-[#075E54] px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-1 text-xs font-bold leading-none">
              <span>Pragati AI Bot</span>
              <CheckCircle2 className="h-3 w-3 text-[#38BDF8] fill-[#38BDF8] stroke-[#075E54]" />
            </div>
            <div className="text-[9px] text-white/80 mt-0.5">24×7 Instant Auto-Replies</div>
          </div>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[9px] font-semibold">
          {current.keyword}
        </span>
      </div>

      {/* Chat Body */}
      <div key={current.keyword} className="mt-3 rounded-xl bg-[#ECE5DD] p-3.5 space-y-2.5 animate-fade-in-up">
        <div className="flex justify-end">
          <div className="max-w-[82%] rounded-xl rounded-tr-xs bg-[#DCF8C6] px-3 py-2 text-[11px] text-[#111827] shadow-2xs">
            {current.userMsg}
            <div className="mt-1 text-right text-[8px] text-[#64748B]">{current.time} ✓✓</div>
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[86%] rounded-xl rounded-tl-xs bg-white px-3 py-2 text-[11px] text-[#111827] shadow-2xs">
            <div className="mb-1 inline-flex items-center gap-1 rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[8px] font-bold text-[#15803D]">
              AI Reply
            </div>
            <p className="leading-relaxed">{current.aiReply}</p>
            <div className="mt-1 text-right text-[8px] text-[#64748B]">{current.time} ✓✓</div>
          </div>
        </div>
      </div>

      {/* Bottom Handoff Bar + Scenario Dots */}
      <div className="mt-3 flex items-center justify-between text-[10px] text-[#64748B]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
          <UserCheck className="h-3.5 w-3.5 text-[#16A34A]" />
          <span>Smart Human Handoff</span>
        </span>
        <div className="flex items-center gap-1.5">
          {chatScenarios.map((item, idx) => (
            <button
              key={item.keyword}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${item.keyword} chat`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-4 bg-[#25D366]' : 'w-1.5 bg-[#CBD5E1]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
