'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Send,
  Bot,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Plane,
  Utensils,
  Briefcase,
  Award,
  Layers,
  Sparkles,
  Workflow,
  Users,
  Calendar,
  MessageSquare,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { HeroDashboardMockup } from '../components/mockups/HeroDashboardMockup';
import { CampaignMockup } from '../components/mockups/CampaignMockup';
import { ChatbotMockup } from '../components/mockups/ChatbotMockup';
import { WorkflowMockup } from '../components/mockups/WorkflowMockup';
import { ContactsMockup } from '../components/mockups/ContactsMockup';
import { SchedulerMockup } from '../components/mockups/SchedulerMockup';
import { AnalyticsMockup } from '../components/mockups/AnalyticsMockup';

type FeatureTabKey =
  | 'campaigns'
  | 'chatbot'
  | 'automation'
  | 'contacts'
  | 'scheduler'
  | 'analytics';

const featureTabs: {
  key: FeatureTabKey;
  label: string;
  icon: React.ElementType;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
}[] = [
    {
      key: 'campaigns',
      label: 'Broadcasts',
      icon: Send,
      eyebrow: 'WhatsApp Marketing Campaigns',
      title: 'Reach More Customers. Make Every Message Count.',
      description:
        'Create and send targeted WhatsApp bulk campaigns with audience selection, live message previews, and flexible scheduling.',
      bullets: [
        'Bulk WhatsApp campaigns with personalized variables',
        'Audience selection and segment targeting',
        'Live message preview before sending',
        'Campaign scheduling and performance tracking',
      ],
    },
    {
      key: 'chatbot',
      label: 'AI Chatbot',
      icon: Bot,
      eyebrow: 'AI Chatbot & Support',
      title: 'Conversations That Never Keep Your Customers Waiting.',
      description:
        'Deliver instant, accurate responses to customer questions 24/7, and hand off complex inquiries to your team seamlessly.',
      bullets: [
        'AI-powered customer conversations around the clock',
        'Automated responses for frequently asked questions',
        'Structured customer query handling',
        'Seamless human handoff when personal support is needed',
      ],
    },
    {
      key: 'automation',
      label: 'Follow-ups',
      icon: Workflow,
      eyebrow: 'Automated Follow-ups',
      title: 'Stay Connected Without Following Up Manually.',
      description:
        'Build automated follow-up sequences that welcome new inquiries, send timely reminders, and keep every conversation moving.',
      bullets: [
        'Automated welcome messages for new inquiries',
        'Smart reminders when customers do not reply',
        'Consistent lead nurturing without manual effort',
      ],
    },
    {
      key: 'contacts',
      label: 'Contacts & CRM',
      icon: Users,
      eyebrow: 'Contact & Audience Management',
      title: 'Know Your Audience. Communicate Smarter.',
      description:
        'Organize your contacts into structured groups, apply custom labels, and send targeted messages to the right audience.',
      bullets: [
        'Centralized WhatsApp contact database',
        'Custom contact groups and audience segmentation',
        'Customer labels for lead stage and intent',
      ],
    },
    {
      key: 'scheduler',
      label: 'Scheduler',
      icon: Calendar,
      eyebrow: 'Campaign Scheduling',
      title: 'Plan Your Campaigns. Let Automation Handle the Rest.',
      description:
        'Schedule WhatsApp broadcasts ahead of time, monitor upcoming campaign statuses, and keep your marketing calendar consistent.',
      bullets: [
        'Visual campaign calendar and queue',
        'Scheduled messages with timezone awareness',
        'Clear campaign status tracking',
      ],
    },
    {
      key: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      eyebrow: 'Analytics & Reporting',
      title: 'Understand Every Campaign. Improve Every Result.',
      description:
        'Monitor delivery, read, and response analytics in one clear dashboard. Sample metrics shown are illustrative.',
      bullets: [
        'Delivery, read, and response rate tracking',
        'Campaign comparison over time',
        'Actionable insights to refine messaging',
      ],
    },
  ];

const industries = [
  {
    name: 'E-commerce & D2C',
    description:
      'Send order updates, cart reminders, and promotional broadcasts to drive repeat purchases.',
    icon: ShoppingBag,
  },
  {
    name: 'Real Estate',
    description:
      'Share property listings, automate inquiry responses, and schedule site visits effortlessly.',
    icon: Building2,
  },
  {
    name: 'Education',
    description:
      'Streamline admissions inquiries, fee reminders, and student communication on WhatsApp.',
    icon: GraduationCap,
  },
  {
    name: 'Healthcare',
    description:
      'Automate appointment confirmations, follow-up reminders, and patient support.',
    icon: HeartPulse,
  },
  {
    name: 'Travel & Hospitality',
    description:
      'Deliver booking confirmations, itinerary updates, and instant guest assistance.',
    icon: Plane,
  },
  {
    name: 'Restaurants',
    description:
      'Manage table reservations, share seasonal menus, and send loyalty offers.',
    icon: Utensils,
  },
  {
    name: 'Marketing Agencies',
    description:
      'Run structured WhatsApp campaigns and automated workflows for client brands.',
    icon: Briefcase,
  },
  {
    name: 'Professional Services',
    description:
      'Qualify leads automatically, book consultations, and keep clients informed.',
    icon: Award,
  },
];

const faqs = [
  {
    q: 'What is Maitri AI?',
    a: 'Maitri AI is an AI-powered WhatsApp Marketing & Customer Communication Platform designed to help businesses manage campaigns, automate follow-ups, and handle customer conversations from one unified workspace.',
  },
  {
    q: 'What can I do with Maitri AI?',
    a: 'You can run WhatsApp marketing campaigns, build AI-powered chatbots, automate customer follow-ups, organize and segment contacts, schedule broadcasts, and track campaign engagement.',
  },
  {
    q: 'Can I send WhatsApp bulk campaigns?',
    a: 'Yes. Maitri AI lets you create, preview, schedule, and send targeted WhatsApp campaigns to segmented contact groups.',
  },
  {
    q: 'Does Maitri AI support AI chatbots?',
    a: 'Yes. You can use AI-powered chatbots to answer frequently asked questions, handle common customer queries 24/7, and route complex conversations to human agents.',
  },
  {
    q: 'Can I automate customer follow-ups?',
    a: 'Yes. You can set up automated follow-up workflows triggered by customer inquiries or campaign interactions so no lead is missed.',
  },
  {
    q: 'Can I schedule campaigns?',
    a: 'Yes. The built-in campaign scheduler lets you plan broadcasts in advance and manage upcoming campaigns from a calendar view.',
  },
  {
    q: 'Does Maitri AI provide campaign analytics?',
    a: 'Yes. You can monitor delivery, read, and response metrics to understand campaign performance and improve future results.',
  },
  {
    q: 'Is WhatsApp Business API required?',
    a: 'Yes, official WhatsApp Business API access is used for compliant business messaging at scale. Our team can guide you through the onboarding requirements.',
  },
  {
    q: 'Which businesses can use Maitri AI?',
    a: 'Maitri AI is built for businesses across E-commerce, Real Estate, Education, Healthcare, Travel & Hospitality, Restaurants, Marketing Agencies, and Professional Services.',
  },
];

export const HomePage: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<FeatureTabKey>('campaigns');
  const [yearly, setYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [liveStats, setLiveStats] = useState({
    messages: 98420,
    conversations: 24892,
    followups: 15240,
    conversion: 3.8,
  });
  const [phoneStep, setPhoneStep] = useState(0);
  const [aiSubStep, setAiSubStep] = useState(0);
  const [broadcastIdx, setBroadcastIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [replyTypedChars, setReplyTypedChars] = useState(0);
  const [audienceCount, setAudienceCount] = useState(15000);
  const [avatarTick, setAvatarTick] = useState(0);

  useEffect(() => {
    const countInterval = setInterval(() => {
      setAudienceCount((c) => c + Math.floor(Math.random() * 5) + 2);
    }, 220);
    const avatarInterval = setInterval(() => {
      setAvatarTick(Math.floor(Math.random() * 9));
    }, 900);
    return () => {
      clearInterval(countInterval);
      clearInterval(avatarInterval);
    };
  }, []);
  const chatRef = useRef<HTMLDivElement>(null);
  const featureRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const broadcastTemplates = [
    {
      message: 'Hi {{Name}} 👋\nExclusive offer just for you!\nGet 20% off on all products.\nShop now and save more! 🛍️',
      time: '10:30 AM',
      replies: [
        { text: 'Sounds good! 👍', time: '10:31 AM' },
        { text: 'Just placed my order 🎉', time: '10:32 AM' },
        { text: 'Thank you for reaching out! Our team will get back to you shortly.', time: '10:32 AM' },
        { text: 'Can you share more details?', time: '10:33 AM' },
      ],
    },
    {
      message: 'Hey {{Name}} 🎉\nYour cart is waiting for you!\nComplete your order in 1 click.\nUse code SAVE15 for extra off! ✨',
      time: '11:15 AM',
      replies: [
        { text: 'Applied SAVE15, thanks! 🙌', time: '11:16 AM' },
        { text: 'Checkout done! 🛒', time: '11:17 AM' },
        { text: 'Awesome! Your 15% discount is applied. Complete checkout anytime!', time: '11:17 AM' },
        { text: 'Is COD available on this?', time: '11:18 AM' },
      ],
    },
    {
      message: 'Hello {{Name}} 🚀\nNew Winter Collection is live!\nFlat 30% OFF for VIP members.\nTap below to explore now! 🧥',
      time: '02:00 PM',
      replies: [
        { text: 'Love the new jackets! 😍', time: '02:01 PM' },
        { text: 'Ordered Size L! 🧥', time: '02:02 PM' },
        { text: 'VIP early access is active! Free express shipping on your order.', time: '02:02 PM' },
        { text: 'Do you have black color?', time: '02:03 PM' },
      ],
    },
    {
      message: 'Hi {{Name}} ✅\nYour order #MT7842 is shipped!\nTrack live delivery updates here.\nThank you for shopping with us! 📦',
      time: '04:45 PM',
      replies: [
        { text: 'Got the tracking link! 👍', time: '04:46 PM' },
        { text: 'Super fast delivery! ⚡', time: '04:47 PM' },
        { text: 'Your package is out for delivery and will arrive tomorrow by 6 PM.', time: '04:47 PM' },
        { text: 'Can I change address?', time: '04:48 PM' },
      ],
    },
    {
      message: 'Hey {{Name}} 💡\nBook your free 1-on-1 demo today!\nAutomate WhatsApp sales & support.\nReply YES to get started! ⚡',
      time: '06:20 PM',
      replies: [
        { text: 'YES, book for tomorrow! 📅', time: '06:21 PM' },
        { text: 'Excited to try Maitri AI! 🚀', time: '06:22 PM' },
        { text: 'Confirmed! Our specialist will connect with you at 11 AM tomorrow.', time: '06:22 PM' },
        { text: 'What is the pricing?', time: '06:23 PM' },
      ],
    },
  ];

  useEffect(() => {
    const current = broadcastTemplates[broadcastIdx];
    const maxReplyLen = Math.max(...current.replies.map((r) => r.text.length));

    if (typedChars < current.message.length) {
      const t = setTimeout(() => setTypedChars((c) => c + 1), 28);
      return () => clearTimeout(t);
    } else if (replyTypedChars < maxReplyLen) {
      const t = setTimeout(() => setReplyTypedChars((c) => c + 1), 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setTypedChars(0);
        setReplyTypedChars(0);
        setAudienceCount(15000);
        setBroadcastIdx((i) => (i + 1) % broadcastTemplates.length);
      }, 1800);
      return () => clearTimeout(t);
    }
  }, [typedChars, replyTypedChars, broadcastIdx]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute('data-feature-key') as FeatureTabKey | null;
            if (key) setActiveFeature(key);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    Object.values(featureRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      if (chatRef.current) {
        chatRef.current.scrollTop = chatRef.current.scrollHeight;
      }
    }, 50);
    return () => clearTimeout(t);
  }, [phoneStep, aiSubStep]);

  useEffect(() => {
    if (phoneStep === 2) {
      setAiSubStep(0);
      const t1 = setTimeout(() => setAiSubStep(1), 2000);
      const t2 = setTimeout(() => setAiSubStep(2), 2075);
      const t3 = setTimeout(() => setAiSubStep(3), 4075);
      const tNext = setTimeout(() => setPhoneStep(3), 4800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(tNext);
      };
    } else if (phoneStep > 2) {
      setAiSubStep(3);
    } else {
      setAiSubStep(0);
    }
  }, [phoneStep]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats((prev) => ({
        messages: prev.messages + Math.floor(Math.random() * 7) + 2,
        conversations: prev.conversations + Math.floor(Math.random() * 4) + 1,
        followups: prev.followups + Math.floor(Math.random() * 5) + 1,
        conversion: prev.conversion === 3.8 ? 3.9 : 3.8,
      }));
    }, 2200);
    const stepTimer = phoneStep === 2 ? null : setTimeout(() => {
      setPhoneStep((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 2400);
    return () => {
      clearInterval(interval);
      if (stepTimer) clearTimeout(stepTimer);
    };
  }, [phoneStep]);

  const broadcastFlowSvg = useMemo(
    () => (
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full z-0"
        viewBox="0 0 1100 390"
        fill="none"
      >
        <path d="M445 105 C 430 45, 515 20, 615 32" stroke="#86EFAC" strokeWidth="2" className="animate-dash-flow" />
        <g transform="translate(618, 12) rotate(-18)">
          <polygon points="0,18 34,0 24,30 16,20" fill="#4ADE80" />
          <polygon points="16,20 34,0 20,25" fill="#16A34A" />
        </g>
        <path d="M588 224 C 685 224, 705 82, 800 82" stroke="#22C55E" strokeWidth="1.5" />
        <circle r="2.5" fill="#22C55E" style={{ offsetPath: "path('M588 224 C 685 224, 705 82, 800 82')", animation: 'flowDot 2s linear infinite' }} />
        <path d="M588 224 C 685 224, 705 154, 800 154" stroke="#22C55E" strokeWidth="1.5" />
        <circle r="2.5" fill="#22C55E" style={{ offsetPath: "path('M588 224 C 685 224, 705 154, 800 154')", animation: 'flowDot 2.2s linear 0.4s infinite' }} />
        <path d="M588 224 C 665 224, 695 259, 760 259" stroke="#22C55E" strokeWidth="1.5" />
        <circle r="2.5" fill="#22C55E" style={{ offsetPath: "path('M588 224 C 665 224, 695 259, 760 259')", animation: 'flowDot 1.8s linear 0.2s infinite' }} />
        <path d="M588 224 C 685 224, 705 364, 800 364" stroke="#22C55E" strokeWidth="1.5" />
        <circle r="2.5" fill="#22C55E" style={{ offsetPath: "path('M588 224 C 685 224, 705 364, 800 364')", animation: 'flowDot 2.4s linear 0.6s infinite' }} />
      </svg>
    ),
    []
  );
    featureTabs.find((t) => t.key === activeFeature) || featureTabs[0];

  const renderActiveMockup = () => {
    switch (activeFeature) {
      case 'campaigns':
        return <CampaignMockup />;
      case 'chatbot':
        return <ChatbotMockup />;
      case 'automation':
        return <WorkflowMockup />;
      case 'contacts':
        return <ContactsMockup />;
      case 'scheduler':
        return <SchedulerMockup />;
      case 'analytics':
        return <AnalyticsMockup />;
    }
  };

  return (
    <>
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#E6FAEE] to-[#CCF5DC] pt-24 pb-16 lg:pt-28 lg:pb-20 text-[#0B1226]">
        {/* Subtle SaaS Dot Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(#16A34A 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <style>{`
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px) rotate(-2deg); }
            50% { transform: translateY(-8px) rotate(-2deg); }
          }
          @keyframes floatSlowRight {
            0%, 100% { transform: translateY(0px) rotate(2deg); }
            50% { transform: translateY(-8px) rotate(2deg); }
          }
          @keyframes dashFlow {
            to { stroke-dashoffset: -32; }
          }
          @keyframes flowDot {
            0% { offset-distance: 0%; }
            100% { offset-distance: 100%; }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes stepFill {
            from { width: 0%; }
            to { width: 100%; }
          }
          @keyframes auroraSweep {
            0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 0.45; }
            50% { transform: translate(-45%, -18px) scale(1.08); opacity: 0.75; }
          }
          @keyframes shimmerSweep {
            0% { transform: translateX(-120%) skewX(-20deg); }
            100% { transform: translateX(220%) skewX(-20deg); }
          }
          @keyframes marqueeRTL {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-float-left { animation: floatSlow 5s ease-in-out infinite; }
          .animate-float-left-delayed { animation: floatSlow 6s ease-in-out 1.2s infinite; }
          .animate-float-right { animation: floatSlowRight 5.5s ease-in-out 0.6s infinite; }
          .animate-float-right-delayed { animation: floatSlowRight 6.2s ease-in-out 1.8s infinite; }
          .animate-dash-flow { stroke-dasharray: 6 10; animation: dashFlow 1.8s linear infinite; }
          .animate-fade-in-up { animation: fadeInUp 0.35s ease-out forwards; }
          .animate-step-fill { animation: stepFill 2.4s linear forwards; }
          .animate-tab-fill { animation: stepFill 3.5s linear forwards; }
          .animate-aurora { animation: auroraSweep 8s ease-in-out infinite; }
          .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
          .animate-marquee-rtl { display: flex; width: max-content; animation: marqueeRTL 22s linear infinite; }
          .animate-marquee-rtl:hover { animation-play-state: paused; }
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>

        {/* Subtle Logo-themed Cyan & Royal Blue radial glows */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-44 h-[420px] w-[420px] rounded-full bg-[#25D366]/15 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-36 h-[440px] w-[440px] rounded-full bg-[#16A34A]/15 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 bottom-20 h-[380px] w-[760px] rounded-full bg-gradient-to-r from-[#25D366]/20 via-[#16A34A]/20 to-[#25D366]/15 blur-[120px] animate-aurora" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#86EFAC]/70 bg-white/95 px-4 py-1.5 text-xs font-medium text-[#1E293B] shadow-[0_4px_20px_-4px_rgba(37,211,102,0.2)] backdrop-blur-md">
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="16" fill="#25D366" />
              <path d="M23.2 19.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" fill="#FFFFFF" />
            </svg>
            <span>AI-Powered WhatsApp Marketing &amp; Automation Platform</span>
          </div>

          {/* Centered Headline */}
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#0B1226] sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
            Grow, Engage &amp; Automate
            <br />
            Your Business on <span className="text-[#16A34A]">WhatsApp</span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-[15px] text-[#475569] leading-relaxed">
            Maitri AI is a complete WhatsApp marketing &amp; customer communication platform
            with AI, automation and powerful campaign tools to help you generate more leads,
            conversions and revenue — on autopilot.
          </p>

          {/* Dual Pill CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#25D366] to-[#16A34A] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_14px_30px_-5px_rgba(37,211,102,0.6)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              <span className="relative">Start Free Trial</span>
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#16A34A] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white/90 px-6 py-2.5 text-sm font-semibold text-[#0B1226] shadow-sm transition-all hover:bg-white hover:border-[#94A3B8]"
            >
              <span>Book a Demo</span>
              <Calendar className="h-4 w-4 text-[#475569]" />
            </Link>
          </div>

          {/* External 5-Step Automation Tracker (Above Phone) */}
          <div className="mx-auto mt-8 max-w-4xl">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {[
                '1. Campaign Sent (Maitri AI)',
                '2. Customer Views Product',
                '3. AI Agent Replies',
                '4. Added to Cart',
                '5. Payment Completed',
              ].map((label, idx) => {
                const isActive = phoneStep === idx;
                const isDone = phoneStep > idx;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setPhoneStep(idx)}
                    className={`relative overflow-hidden rounded-full px-3.5 pt-1.5 pb-2 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#25D366] text-white shadow-md shadow-[#25D366]/30 scale-105'
                        : isDone
                        ? 'bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]'
                        : 'bg-white/85 text-[#475569] border border-[#E2E8F0] hover:bg-white'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-black/10">
                      <span
                        key={`${idx}-${phoneStep}`}
                        className={`block h-full ${
                          isActive ? 'bg-white animate-step-fill' : isDone ? 'w-full bg-[#16A34A]' : 'w-0'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mx-auto mt-2 flex flex-col items-center">
              <div className="h-6 w-0.5 bg-gradient-to-b from-[#25D366] to-[#16A34A] animate-pulse" />
              <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-ping" />
            </div>
          </div>

          {/* Phone Mockup + Floating Cards Showcase */}
          <div className="relative mx-auto mt-2 max-w-5xl pb-6">
            <svg aria-hidden="true" className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full" viewBox="0 0 1000 420" fill="none">
              <path d="M270 110 C 350 110, 360 175, 415 185" stroke="#16A34A" strokeOpacity="0.35" strokeWidth="2" className="animate-dash-flow" />
              <circle r="4" fill="#16A34A"><animateMotion dur="2.4s" repeatCount="indefinite" path="M270 110 C 350 110, 360 175, 415 185" /></circle>
              <path d="M265 290 C 340 290, 360 245, 415 235" stroke="#16A34A" strokeOpacity="0.35" strokeWidth="2" className="animate-dash-flow" />
              <circle r="4" fill="#25D366"><animateMotion dur="2.1s" repeatCount="indefinite" begin="0.5s" path="M265 290 C 340 290, 360 245, 415 235" /></circle>
              <path d="M585 185 C 640 175, 650 115, 730 115" stroke="#16A34A" strokeOpacity="0.35" strokeWidth="2" className="animate-dash-flow" />
              <circle r="4" fill="#25D366"><animateMotion dur="2.6s" repeatCount="indefinite" begin="0.3s" path="M585 185 C 640 175, 650 115, 730 115" /></circle>
              <path d="M585 235 C 640 245, 650 295, 730 295" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="2" className="animate-dash-flow" />
              <circle r="4" fill="#16A34A"><animateMotion dur="2.3s" repeatCount="indefinite" begin="0.9s" path="M585 235 C 640 245, 650 295, 730 295" /></circle>
            </svg>

            <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              {/* Left Floating Cards */}
              <div className="hidden lg:flex lg:col-span-4 flex-col items-end gap-8 pr-2">
                <div className="animate-float-left w-full max-w-[265px] rounded-2xl border border-white/80 bg-white/95 p-4 text-left shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1E293B]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A]"><Send className="h-3.5 w-3.5" /></span>
                    <span>Bulk Campaigns</span>
                  </div>
                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <div>
                      <div className="font-display text-2xl font-extrabold text-[#0B1226] leading-none tabular-nums">{liveStats.messages.toLocaleString()}</div>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <span className="text-[11px] text-[#64748B]">Messages Sent</span>
                        <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">↑ +45%</span>
                      </div>
                    </div>
                    <svg className="h-10 w-16 shrink-0" viewBox="0 0 64 40" fill="none">
                      <path d="M2 34C10 34 14 24 22 24C30 24 34 28 42 18C48 11 54 6 62 4" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round">
                        <animate attributeName="d" dur="3.5s" repeatCount="indefinite" values="M2 34C10 34 14 24 22 24C30 24 34 28 42 18C48 11 54 6 62 4;M2 30C10 26 14 32 22 20C30 14 34 24 42 14C48 8 54 12 62 6;M2 34C10 34 14 24 22 24C30 24 34 28 42 18C48 11 54 6 62 4" />
                      </path>
                      <circle cx="62" cy="4" r="3" fill="#16A34A"><animate attributeName="cy" dur="3.5s" repeatCount="indefinite" values="4;6;4" /></circle>
                    </svg>
                  </div>
                </div>

                <div className="animate-float-left-delayed w-full max-w-[250px] self-center rounded-2xl border border-white/80 bg-white/95 p-4 text-left shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1E293B]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A]"><Bot className="h-3.5 w-3.5" /></span>
                      <span>AI Agent</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                      <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" /><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#16A34A]" /></span>
                      Active
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-2.5 py-1.5 border border-[#E2E8F0]">
                    <span className="text-[10px] font-medium text-[#475569]">WhatsApp AI replying</span>
                    <span className="flex items-center gap-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Center iPhone Mockup */}
              <div className="lg:col-span-4 flex justify-center relative">
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[330px] w-[330px] rounded-full border border-[#16A34A]/20 animate-ping" style={{ animationDuration: '3.5s' }} />
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[390px] w-[390px] rounded-full border border-[#25D366]/15 animate-pulse" />
                <div className="hidden lg:flex items-center gap-1.5 absolute -left-24 top-6 z-20 rounded-full border border-[#DCFCE7] bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#15803D] shadow-lg animate-bounce" style={{ animationDuration: '3.2s' }}>
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" /><span>✓✓ Auto-Reply Sent</span>
                </div>
                <div className="hidden lg:flex items-center gap-1.5 absolute -right-24 bottom-12 z-20 rounded-full border border-[#DCFCE7] bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#16A34A] shadow-lg animate-bounce" style={{ animationDuration: '3.8s', animationDelay: '0.8s' }}>
                  <Sparkles className="h-3 w-3 text-[#F59E0B]" /><span>Workflow Triggered</span>
                </div>
                <Sparkles className="hidden lg:block absolute -right-4 top-6 h-6 w-6 text-[#16A34A] fill-[#16A34A] animate-pulse" />

                <div className="relative w-full max-w-[268px] overflow-hidden rounded-[40px] border-[7px] border-[#0F172A] bg-[#EFEAE2] text-left shadow-[0_35px_70px_-15px_rgba(22,163,74,0.25)] ring-1 ring-[#25D366]/20">
                  <div className="flex items-center justify-between bg-white px-4 pt-2 pb-1.5 text-[10px] font-bold text-[#0F172A]">
                    <span>9:41</span>
                    <div className="h-4 w-20 rounded-full bg-[#0F172A]" />
                    <div className="flex items-center gap-1"><span className="inline-block h-2 w-2.5 rounded-xs bg-[#0F172A]" /><span className="inline-block h-2 w-3.5 rounded-xs border border-[#0F172A] bg-[#0F172A]" /></div>
                  </div>

                  <div className="relative flex flex-col bg-[#EFEAE2]">
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-2.5 py-2 text-[#111B21]">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#54656F]">←</span>
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E2E8F0] bg-white p-0.5 shadow-2xs">
                          <img src="/images/maitri-logo.png" alt="Maitri Store" className="h-full w-full object-contain" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1 text-[11px] font-bold leading-none">
                            <span>Maitri Store</span>
                            <CheckCircle2 className="h-3 w-3 text-[#1D9BF0] fill-[#1D9BF0] stroke-white" />
                          </div>
                          <div className="text-[9px] text-[#667781] mt-0.5">Business Account</div>
                        </div>
                      </div>
                      <span className="text-[#54656F] text-xs font-bold">⋮</span>
                    </div>

                    <div ref={chatRef} className="no-scrollbar relative p-2.5 h-[445px] flex flex-col gap-2 overflow-y-auto scroll-smooth">
                      <div className="mx-auto rounded-md bg-white/90 px-2.5 py-0.5 text-[9px] font-semibold text-[#54656F] shadow-2xs shrink-0">Today</div>
                      <div className="mx-auto w-full rounded-lg bg-[#D9FDD3]/90 px-2.5 py-1.5 text-center text-[8.5px] text-[#111B21] leading-snug shrink-0">
                        This business uses a secure service from Meta to manage this chat. Tap to learn more.
                      </div>
                      <div className="mx-auto w-full rounded-2xl bg-white p-3 text-center shadow-2xs shrink-0">
                        <img src="/images/maitri-logo.png" alt="Maitri Store" className="mx-auto h-6 w-auto object-contain" />
                        <div className="mt-1.5 flex items-center justify-center gap-1 text-[11px] font-bold text-[#0B1226]">
                          <span>Maitri Store</span>
                          <CheckCircle2 className="h-3 w-3 text-[#1D9BF0] fill-[#1D9BF0] stroke-white" />
                        </div>
                        <div className="text-[9px] text-[#667781]">Business account</div>
                        <div className="mt-2 rounded-full border border-[#D1D7DB] py-1 text-[9px] font-semibold text-[#15803D]">Manage messages</div>
                      </div>

                      <div className="animate-fade-in-up max-w-[92%] overflow-hidden rounded-xl rounded-tl-none bg-white shadow-xs shrink-0">
                        <div className="relative h-24 w-full overflow-hidden bg-[#990F24]">
                          <img src="/images/christmas-sale.jpg" alt="Merry Christmas Sale 50% OFF" className="h-full w-full object-cover" />
                        </div>
                        <div className="px-2.5 py-1.5 text-[10px] text-[#111B21] leading-snug">
                          <p className="font-semibold">Hi Piyush! 👋</p>
                          <p className="mt-0.5 text-[#3B4A54]">Our Christmas Sale is live! Tap below to shop directly on WhatsApp.</p>
                          <div className="mt-0.5 text-right text-[8px] text-[#667781]">11:42 AM</div>
                        </div>
                        <div className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB] text-center text-[10px] font-semibold text-[#16A34A]">
                          <div className="py-1">Shop Now</div>
                          <div className={`py-1 transition-all ${phoneStep === 0 ? 'bg-[#F0FDF4] ring-2 ring-inset ring-[#16A34A]/50 animate-pulse' : ''}`}>
                            View Products {phoneStep === 0 && <span className="ml-1">👆</span>}
                          </div>
                        </div>
                      </div>

                      {phoneStep >= 1 && (
                        <div className="animate-fade-in-up space-y-1.5 shrink-0">
                          <div className="ml-auto max-w-[75%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-2.5 py-1 text-[10px] text-[#111B21] shadow-2xs">
                            View Products <span className="text-[8px] text-[#53BDEB] font-bold ml-1">11:42 AM ✓✓</span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            <div className={`rounded-xl bg-white p-1.5 shadow-xs ring-2 ring-[#16A34A] transition-all duration-300 ${phoneStep === 1 ? '-translate-y-1.5 scale-[1.06] shadow-lg z-10' : ''}`}>
                              <div className="h-12 overflow-hidden rounded-lg bg-[#F1F5F9]"><img src="/images/product-polo.jpg" alt="Knit Polo" className="h-full w-full object-cover" /></div>
                              <div className="mt-1 text-[9px] font-bold text-[#0B1226] truncate">Knit Polo</div>
                              <div className="text-[9px] font-bold text-[#16A34A]">₹2,999</div>
                              <div className={`mt-1 rounded-md bg-[#25D366] py-0.5 text-center text-[8px] font-bold text-white ${phoneStep === 1 ? 'ring-2 ring-[#16A34A] animate-pulse' : ''}`}>Buy Now {phoneStep === 1 && '👆'}</div>
                            </div>
                            <div className="rounded-xl bg-white p-1.5 shadow-xs">
                              <div className="h-12 overflow-hidden rounded-lg bg-[#F1F5F9]"><img src="/images/product-tshirt.png" alt="Yellow Tee" className="h-full w-full object-cover" /></div>
                              <div className="mt-1 text-[9px] font-bold text-[#0B1226] truncate">Yellow Tee</div>
                              <div className="text-[9px] font-bold text-[#16A34A]">₹1,299</div>
                              <div className="mt-1 rounded-md bg-[#F0FDF4] py-0.5 text-center text-[8px] font-bold text-[#16A34A]">View</div>
                            </div>
                            <div className="rounded-xl bg-white p-1.5 shadow-xs">
                              <div className="h-12 overflow-hidden rounded-lg bg-[#F1F5F9]"><img src="/images/product-headphones.png" alt="Headphones" className="h-full w-full object-contain p-0.5" /></div>
                              <div className="mt-1 text-[9px] font-bold text-[#0B1226] truncate">Headphones</div>
                              <div className="text-[9px] font-bold text-[#16A34A]">₹4,999</div>
                              <div className="mt-1 rounded-md bg-[#F0FDF4] py-0.5 text-center text-[8px] font-bold text-[#16A34A]">View</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {phoneStep >= 2 && (
                        <div className="animate-fade-in-up space-y-1.5 shrink-0">
                          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-2.5 py-1.5 text-[10px] text-[#111B21] shadow-2xs">
                            <p className="font-medium">Is Size L in stock &amp; delivery time?</p>
                            <div className="mt-0.5 text-right text-[8px] text-[#53BDEB] font-bold">11:43 AM ✓✓</div>
                          </div>
                          {aiSubStep === 0 && (
                            <div className="max-w-[45%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-2xs flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.15s' }} />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.3s' }} />
                            </div>
                          )}
                          {aiSubStep >= 1 && (
                            <div className="animate-fade-in-up max-w-[88%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 text-[10px] text-[#111B21] shadow-2xs">
                              <p className="text-[8px] font-bold text-[#16A34A]">🤖 Maitri AI Agent</p>
                              <p className="mt-0.5">Yes! Size L is in stock. Free express delivery in 2 days!</p>
                              <div className="mt-0.5 text-right text-[8px] text-[#667781]">11:43 AM</div>
                            </div>
                          )}
                          {aiSubStep >= 2 && (
                            <div className="animate-fade-in-up ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-2.5 py-1.5 text-[10px] text-[#111B21] shadow-2xs">
                              <p className="font-medium">Any return policy if size doesn&apos;t fit?</p>
                              <div className="mt-0.5 text-right text-[8px] text-[#53BDEB] font-bold">11:43 AM ✓✓</div>
                            </div>
                          )}
                          {aiSubStep === 2 && (
                            <div className="max-w-[45%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-2xs flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.15s' }} />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-bounce" style={{ animationDelay: '0.3s' }} />
                            </div>
                          )}
                          {aiSubStep >= 3 && (
                            <div className="animate-fade-in-up max-w-[88%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 text-[10px] text-[#111B21] shadow-2xs">
                              <p className="text-[8px] font-bold text-[#16A34A]">🤖 Maitri AI Agent</p>
                              <p className="mt-0.5">7-day easy exchange &amp; free return pickup included!</p>
                              <div className="mt-0.5 text-right text-[8px] text-[#667781]">11:43 AM</div>
                            </div>
                          )}
                        </div>
                      )}

                      {phoneStep >= 3 && (
                        <div className="animate-fade-in-up space-y-1.5 shrink-0">
                          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-2.5 py-1.5 text-[10px] text-[#111B21] shadow-2xs">
                            <p className="font-medium">Great! Add Size L to my cart 🛒</p>
                            <div className="mt-0.5 text-right text-[8px] text-[#53BDEB] font-bold">11:44 AM ✓✓</div>
                          </div>
                          <div className="max-w-[90%] rounded-xl rounded-tl-none bg-white p-2 shadow-xs border border-[#E5E7EB]">
                            <div className="flex items-center gap-2">
                              <div className="h-9 w-9 overflow-hidden rounded-lg bg-[#F0FDF4] shrink-0"><img src="/images/product-polo.jpg" alt="Knit Polo" className="h-full w-full object-cover" /></div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[10px] font-bold text-[#0B1226] truncate">🛒 Added to Cart (1)</div>
                                <div className="text-[9px] text-[#16A34A] font-bold">Knit Polo (L) • ₹2,999</div>
                              </div>
                              <span className={`rounded-lg bg-[#25D366] px-2 py-1 text-[9px] font-bold text-white shrink-0 ${phoneStep === 3 ? 'ring-2 ring-[#16A34A] animate-pulse' : ''}`}>Pay Now {phoneStep === 3 && '👆'}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {phoneStep >= 4 && (
                      <div className="animate-fade-in-up absolute inset-0 z-30 flex flex-col items-center justify-center bg-white p-4 text-center overflow-hidden">
                        <span className="absolute left-6 top-16 h-2 w-2 rounded-full bg-[#25D366] animate-ping" />
                        <span className="absolute right-8 top-20 h-2 w-2 rounded-full bg-[#16A34A] animate-bounce" />
                        <span className="absolute left-10 bottom-16 h-2 w-2 rounded-full bg-[#F59E0B] animate-bounce" style={{ animationDelay: '0.3s' }} />
                        <span className="absolute right-7 bottom-14 h-2 w-2 rounded-full bg-[#25D366] animate-ping" style={{ animationDelay: '0.5s' }} />
                        <div className="relative flex items-center justify-center">
                          <span className="absolute h-20 w-20 rounded-full bg-[#25D366]/20 animate-ping" />
                          <span className="absolute h-16 w-16 rounded-full bg-[#25D366]/15 animate-pulse" />
                          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30"><Check className="h-6 w-6 stroke-[3]" /></div>
                        </div>
                        <div className="mt-3 font-display text-sm font-extrabold text-[#0B1226]">Payment Successful!</div>
                        <p className="mt-0.5 text-[9.5px] text-[#64748B]">Order <span className="font-bold text-[#0B1226]">#MT7842</span> confirmed</p>
                        <div className="mt-3 w-full flex items-center gap-2.5 rounded-xl bg-[#F8FAFC] p-2 text-left border border-[#E2E8F0]">
                          <img src="/images/product-polo.jpg" alt="Knit Polo" className="h-9 w-9 rounded-lg object-cover shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] font-bold text-[#0B1226] truncate">Knit Polo (Size L)</div>
                            <div className="text-[9px] font-bold text-[#16A34A]">₹2,999 • Paid</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 bg-[#F0F2F5] px-2.5 py-2">
                      <div className="flex-1 rounded-full bg-white px-3 py-1.5 text-[10px] text-[#667781] shadow-2xs">Message</div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00A884] text-white shadow-xs"><Send className="h-3.5 w-3.5" /></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Floating Cards */}
              <div className="hidden lg:flex lg:col-span-4 flex-col items-start gap-8 pl-2">
                <div className="animate-float-right w-full max-w-[265px] rounded-2xl border border-white/80 bg-white/95 p-4 text-left shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1E293B]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A]"><BarChart3 className="h-3.5 w-3.5" /></span>
                    <span>Lead to Conversion</span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-2xl font-extrabold text-[#0B1226] leading-none tabular-nums">{liveStats.conversion.toFixed(1)}×</div>
                      <div className="mt-1 text-[11px] text-[#64748B]">Higher Conversions</div>
                    </div>
                    <div className="flex items-end gap-1 h-8">
                      <span className="w-1.5 rounded-t bg-[#86EFAC] h-3 animate-pulse" />
                      <span className="w-1.5 rounded-t bg-[#4ADE80] h-5 animate-pulse" style={{ animationDelay: '0.2s' }} />
                      <span className="w-1.5 rounded-t bg-[#16A34A] h-7 animate-pulse" style={{ animationDelay: '0.4s' }} />
                      <span className="ml-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">↑ +62%</span>
                    </div>
                  </div>
                </div>

                <div className="animate-float-right-delayed w-full max-w-[265px] rounded-2xl border border-white/80 bg-white/95 p-4 text-left shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1E293B]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A]"><Calendar className="h-3.5 w-3.5" /></span>
                    <span>Automated Follow-ups</span>
                  </div>
                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <div>
                      <div className="font-display text-2xl font-extrabold text-[#0B1226] leading-none tabular-nums">{liveStats.followups.toLocaleString()}</div>
                      <div className="mt-1 text-[11px] text-[#64748B]">Follow-ups Sent</div>
                    </div>
                    <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">↑ +37%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right-to-Left Scrolling Company Logos Marquee */}
      <section className="overflow-hidden bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Trusted by 1,000+ Fast-Growing Brands
          </p>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-rtl flex items-center gap-12 px-6">
            {[
              'StyleMart', 'UrbanKart', 'FreshBasket', 'EduSpark', 'HealthPlus', 'TravelNest', 'FitPulse', 'TechNova',
              'StyleMart', 'UrbanKart', 'FreshBasket', 'EduSpark', 'HealthPlus', 'TravelNest', 'FitPulse', 'TechNova',
            ].map((brand, idx) => (
              <div key={`${brand}-${idx}`} className="flex items-center gap-2 text-slate-400 hover:text-[#16A34A] transition-colors select-none shrink-0">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0FDF4] text-xs font-extrabold text-[#16A34A]">{brand[0]}</span>
                <span className="font-display text-base font-bold tracking-tight">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AiSensy-Style Interactive Tabbed Product Showcase */}
      <section className="py-20 bg-[#F0FDF4]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="One Unified Platform"
              title="One Platform. Complete WhatsApp Marketing & Automation."
              description="Explore how Maitri AI brings together broadcasts, AI chatbots, follow-up workflows, and analytics."
            />
          </Reveal>

          {/* Left Sticky Tabs + Right Scrollable Content & Mockups */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Left Side: Premium Sticky Vertical Tabs */}
            <div className="relative lg:col-span-4 lg:sticky lg:top-[18vh] rounded-3xl border border-[#DCE6F7] bg-gradient-to-b from-white to-[#F8FAFF] p-3.5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] space-y-1.5">
              {featureTabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isActive = activeFeature === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveFeature(tab.key);
                      featureRefs.current[tab.key]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className={`group relative overflow-hidden w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left text-sm transition-colors duration-200 cursor-pointer border ${
                      isActive
                        ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#0B1226] shadow-xs'
                        : 'bg-transparent border-transparent text-[#475569] hover:bg-white hover:border-[#E2E8F0]'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-[#16A34A]"
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#16A34A] text-white shadow-xs'
                            : 'bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#F0FDF4] group-hover:text-[#16A34A]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold tracking-wider ${isActive ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>
                            0{idx + 1}
                          </span>
                          <span className="font-display font-bold truncate">{tab.label}</span>
                        </div>
                        <div
                          className={`text-[11px] truncate mt-0.5 ${
                            isActive ? 'text-[#475569]' : 'text-[#64748B]'
                          }`}
                        >
                          {tab.eyebrow}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                        isActive ? 'text-[#16A34A]' : 'text-slate-300 group-hover:text-[#16A34A]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Side: Scrollable Feature Content + Mockup Cards */}
            <div className="lg:col-span-8 space-y-8">
              {featureTabs.map((tab) => {
                const mockupMap: Record<FeatureTabKey, React.ReactNode> = {
                  campaigns: <CampaignMockup />,
                  chatbot: <ChatbotMockup />,
                  automation: <WorkflowMockup />,
                  contacts: <ContactsMockup />,
                  scheduler: <SchedulerMockup />,
                  analytics: <AnalyticsMockup />,
                };
                const isActiveCard = activeFeature === tab.key;
                return (
                  <div
                    key={tab.key}
                    data-feature-key={tab.key}
                    ref={(el) => {
                      featureRefs.current[tab.key] = el;
                    }}
                    className={`rounded-3xl border bg-white p-6 sm:p-9 transition-all duration-500 ease-out ${
                      isActiveCard
                        ? 'scale-100 opacity-100 border-[#16A34A]/45 ring-2 ring-[#16A34A]/20 shadow-[0_25px_60px_-15px_rgba(23,105,255,0.22)]'
                        : 'scale-[0.97] opacity-80 border-[#E5EAF2] shadow-[0_10px_40px_-15px_rgba(15,23,42,0.06)] hover:opacity-100 hover:scale-[0.99]'
                    }`}
                  >
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-5 space-y-4">
                        <span className="inline-flex items-center rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#16A34A]">
                          {tab.eyebrow}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1226]">
                          {tab.title}
                        </h3>
                        <p className="text-sm text-[#64748B] leading-relaxed">
                          {tab.description}
                        </p>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#111827]">
                          {tab.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <Check className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-1">
                          <Button variant="primary" to={`/features#${tab.key}`}>
                            Explore {tab.label}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#F8FAFF] to-[#F0FDF4] p-3 border border-[#E2E8F0]/70">
                        {mockupMap[tab.key]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Broadcast & Automation Flow (Above Footer) */}
      <section className="relative overflow-hidden bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12 px-4 py-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1226] leading-[1.25]">
              Engage Customers. Automate Conversations. Accelerate{' '}
              <span className="inline-block rounded-md bg-[#DCFCE7] px-2.5 py-0.5 text-[#16A34A]">
                Growth
              </span>
              .
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
              Reach the right audience, send personalized WhatsApp campaigns, automate customer engagement, and track business growth — all from one platform.
            </p>
          </div>
          {/* Top Flow: Audience -> Broadcast Message -> 4 Replies */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:pt-14">
            {broadcastFlowSvg}
            {/* Left: Audience Card + 3 Floating Icons Above */}
            <div className="lg:col-span-3 flex flex-col items-center relative z-10">
              {/* 3 Floating Icon Tiles Above Audience Card */}
              <div className="hidden lg:flex items-center justify-center gap-5 mb-14 translate-x-20 -translate-y-8">
                <span className="animate-float-left translate-y-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-[0_10px_25px_rgba(15,23,42,0.08)] border border-[#F1F5F9] text-[#16A34A]">
                  <Users className="h-4 w-4" />
                </span>
                <span className="animate-float-right -translate-y-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-[0_10px_25px_rgba(15,23,42,0.08)] border border-[#F1F5F9]">
                  <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#25D366" d="M24 4C12.95 4 4 12.95 4 24c0 3.63.97 7.03 2.66 9.96L4 44l10.29-2.61A19.9 19.9 0 0 0 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"/>
                    <path fill="#FFFFFF" d="M33.6 28.4c-.5-.25-2.95-1.45-3.4-1.62-.46-.17-.79-.25-1.12.25-.33.5-1.29 1.62-1.58 1.95-.29.33-.58.37-1.08.12-.5-.25-2.11-.78-4.02-2.48-1.49-1.33-2.49-2.97-2.78-3.47-.29-.5-.03-.77.22-1.02.22-.22.5-.58.75-.87.25-.29.33-.5.5-.83.17-.33.08-.62-.04-.87-.12-.25-1.12-2.7-1.54-3.7-.4-.97-.82-.84-1.12-.85h-.96c-.33 0-.87.12-1.33.62-.46.5-1.74 1.7-1.74 4.15s1.79 4.81 2.04 5.14c.25.33 3.52 5.38 8.53 7.54 1.19.51 2.12.82 2.85 1.05 1.2.38 2.29.33 3.15.2.96-.14 2.95-1.21 3.37-2.37.41-1.16.41-2.16.29-2.37-.12-.21-.46-.33-.96-.58z"/>
                  </svg>
                </span>
                <span className="translate-y-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-[0_10px_25px_rgba(15,23,42,0.08)] border border-[#F1F5F9]">
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2" y="12" width="3.5" height="6" rx="1" fill="#86EFAC" />
                    <rect x="8.25" y="8" width="3.5" height="10" rx="1" fill="#22C55E" />
                    <rect x="14.5" y="3" width="3.5" height="15" rx="1" fill="#16A34A" />
                  </svg>
                </span>
              </div>
              <div className="relative w-full max-w-[215px] rounded-3xl border border-[#F1F5F9] bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] text-center">
                {/* Animated Dotted Emission Connector to Broadcast Message */}
                <svg
                  aria-hidden="true"
                  className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 h-5 w-20"
                  viewBox="0 0 80 20"
                  fill="none"
                >
                  <path
                    d="M0 10 H80"
                    stroke="#22C55E"
                    strokeWidth="2"
                    className="animate-dash-flow"
                  />
                  <circle r="3" fill="#16A34A">
                    <animateMotion dur="1.5s" repeatCount="indefinite" path="M0 10 H80" />
                  </circle>
                </svg>
                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1E293B]">
                  <Users className="h-3.5 w-3.5 text-[#16A34A]" />
                  <span>Audience</span>
                </div>
                <div className="mt-2.5 font-display text-3xl font-extrabold text-[#16A34A] leading-none tabular-nums">
                  {audienceCount.toLocaleString()}
                </div>
                <div className="text-xs text-[#64748B] mt-1">Users</div>
                <div className="mt-4 grid grid-cols-5 gap-1.5">
                  {[
                    '/images/indian-1.jpg',
                    '/images/indian-2.jpg',
                    '/images/indian-3.jpg',
                    '/images/indian-4.jpg',
                    '/images/indian-5.jpg',
                    '/images/indian-6.jpg',
                    '/images/indian-7.jpg',
                    '/images/indian-8.jpg',
                    '/images/indian-9.jpg',
                  ].map((_, idx, arr) => {
                    const rotatedSrc = arr[(idx + avatarTick) % arr.length];
                    return (
                      <img
                        key={idx}
                        src={rotatedSrc}
                        alt={`Indian User ${idx + 1}`}
                        className="h-7 w-7 rounded-full object-cover border border-white shadow-2xs"
                      />
                    );
                  })}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DCFCE7] text-xs font-bold text-[#16A34A]">
                    +
                  </span>
                </div>
              </div>
            </div>

            {/* Center: Broadcast Message Card */}
            <div className="lg:col-span-4 flex justify-center relative z-10">
              <div className="relative w-full max-w-[300px] rounded-3xl border border-[#F1F5F9] bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)]">
                <span aria-hidden="true" className="hidden lg:flex items-center justify-center absolute -right-1.5 top-1/2 -translate-y-1/2 z-30 h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#16A34A]" />
                </span>
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B1226]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
                    <Send className="h-3.5 w-3.5" />
                  </span>
                  <span>Broadcast Message</span>
                </div>
                <div className="mt-3.5 rounded-2xl bg-[#F1F8E9] p-4 text-xs text-[#1E293B] leading-relaxed h-[148px] overflow-hidden flex flex-col justify-between">
                  <div className="whitespace-pre-line">
                    {broadcastTemplates[broadcastIdx].message.slice(0, typedChars)}
                    <span className="inline-block w-0.5 h-3.5 bg-[#16A34A] ml-0.5 align-middle animate-pulse" />
                  </div>
                  <div className="mt-2 text-right text-[10px] font-bold text-[#16A34A]">
                    {broadcastTemplates[broadcastIdx].time} ✓✓
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 4 Connected Reply / Auto-Reply Cards */}
            <div className="lg:col-span-5 space-y-3 relative z-10 flex flex-col items-end">
              <div className="relative w-full max-w-[300px] h-[62px] flex items-center justify-between gap-3 rounded-2xl border border-[#F1F5F9] bg-white px-4 py-3 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]">
                <span aria-hidden="true" className="hidden lg:flex items-center justify-center absolute -left-1.5 top-1/2 -translate-y-1/2 z-30 h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A34A]" />
                </span>
                {replyTypedChars === 0 ? (
                  <div className="flex items-center gap-1.5 mx-auto">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <img src="/images/indian-2.jpg" alt="Priya" className="h-8 w-8 shrink-0 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-semibold text-[#0B1226] min-h-[16px]">
                          {broadcastTemplates[broadcastIdx].replies[0].text.slice(0, replyTypedChars)}
                          {typedChars >= broadcastTemplates[broadcastIdx].message.length &&
                            replyTypedChars < broadcastTemplates[broadcastIdx].replies[0].text.length && (
                              <span className="inline-block w-0.5 h-3 bg-[#16A34A] ml-0.5 align-middle animate-pulse" />
                            )}
                        </div>
                        <div className="text-[10px] text-[#64748B]">{broadcastTemplates[broadcastIdx].replies[0].time}</div>
                      </div>
                    </div>
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                      <path fill="#25D366" d="M24 4C12.95 4 4 12.95 4 24c0 3.63.97 7.03 2.66 9.96L4 44l10.29-2.61A19.9 19.9 0 0 0 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"/>
                      <path fill="#FFFFFF" d="M33.6 28.4c-.5-.25-2.95-1.45-3.4-1.62-.46-.17-.79-.25-1.12.25-.33.5-1.29 1.62-1.58 1.95-.29.33-.58.37-1.08.12-.5-.25-2.11-.78-4.02-2.48-1.49-1.33-2.49-2.97-2.78-3.47-.29-.5-.03-.77.22-1.02.22-.22.5-.58.75-.87.25-.29.33-.5.5-.83.17-.33.08-.62-.04-.87-.12-.25-1.12-2.7-1.54-3.7-.4-.97-.82-.84-1.12-.85h-.96c-.33 0-.87.12-1.33.62-.46.5-1.74 1.7-1.74 4.15s1.79 4.81 2.04 5.14c.25.33 3.52 5.38 8.53 7.54 1.19.51 2.12.82 2.85 1.05 1.2.38 2.29.33 3.15.2.96-.14 2.95-1.21 3.37-2.37.41-1.16.41-2.16.29-2.37-.12-.21-.46-.33-.96-.58z"/>
                    </svg>
                  </>
                )}
              </div>

              <div className="relative w-full max-w-[300px] h-[62px] flex items-center justify-between gap-3 rounded-2xl border border-[#F1F5F9] bg-white px-4 py-3 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]">
                <span aria-hidden="true" className="hidden lg:flex items-center justify-center absolute -left-1.5 top-1/2 -translate-y-1/2 z-30 h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A34A]" />
                </span>
                {replyTypedChars === 0 ? (
                  <div className="flex items-center gap-1.5 mx-auto">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <img src="/images/indian-5.jpg" alt="Rahul" className="h-8 w-8 shrink-0 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-semibold text-[#0B1226] min-h-[16px]">
                          {broadcastTemplates[broadcastIdx].replies[1].text.slice(0, replyTypedChars)}
                          {typedChars >= broadcastTemplates[broadcastIdx].message.length &&
                            replyTypedChars < broadcastTemplates[broadcastIdx].replies[1].text.length && (
                              <span className="inline-block w-0.5 h-3 bg-[#16A34A] ml-0.5 align-middle animate-pulse" />
                            )}
                        </div>
                        <div className="text-[10px] text-[#64748B]">{broadcastTemplates[broadcastIdx].replies[1].time}</div>
                      </div>
                    </div>
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                      <path fill="#25D366" d="M24 4C12.95 4 4 12.95 4 24c0 3.63.97 7.03 2.66 9.96L4 44l10.29-2.61A19.9 19.9 0 0 0 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"/>
                      <path fill="#FFFFFF" d="M33.6 28.4c-.5-.25-2.95-1.45-3.4-1.62-.46-.17-.79-.25-1.12.25-.33.5-1.29 1.62-1.58 1.95-.29.33-.58.37-1.08.12-.5-.25-2.11-.78-4.02-2.48-1.49-1.33-2.49-2.97-2.78-3.47-.29-.5-.03-.77.22-1.02.22-.22.5-.58.75-.87.25-.29.33-.5.5-.83.17-.33.08-.62-.04-.87-.12-.25-1.12-2.7-1.54-3.7-.4-.97-.82-.84-1.12-.85h-.96c-.33 0-.87.12-1.33.62-.46.5-1.74 1.7-1.74 4.15s1.79 4.81 2.04 5.14c.25.33 3.52 5.38 8.53 7.54 1.19.51 2.12.82 2.85 1.05 1.2.38 2.29.33 3.15.2.96-.14 2.95-1.21 3.37-2.37.41-1.16.41-2.16.29-2.37-.12-.21-.46-.33-.96-.58z"/>
                    </svg>
                  </>
                )}
              </div>

              <div className="relative w-full max-w-[340px] h-[124px] rounded-2xl border border-[#86EFAC] bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-white p-4 shadow-[0_15px_35px_-10px_rgba(34,197,94,0.22)]">
                <span aria-hidden="true" className="hidden lg:flex items-center justify-center absolute -left-1.5 top-1/2 -translate-y-1/2 z-30 h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A34A]" />
                </span>
                {replyTypedChars === 0 ? (
                  <div className="flex items-center gap-1.5 mx-auto">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#15803D]">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A]">
                        <Bot className="h-3.5 w-3.5" />
                      </span>
                      <span>AI Agent Reply</span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#1E293B] leading-relaxed min-h-[34px]">
                      {broadcastTemplates[broadcastIdx].replies[2].text.slice(0, replyTypedChars)}
                      {typedChars >= broadcastTemplates[broadcastIdx].message.length &&
                        replyTypedChars < broadcastTemplates[broadcastIdx].replies[2].text.length && (
                          <span className="inline-block w-0.5 h-3 bg-[#16A34A] ml-0.5 align-middle animate-pulse" />
                        )}
                    </p>
                    <div className="mt-1.5 text-right text-[9px] font-bold text-[#16A34A]">
                      {broadcastTemplates[broadcastIdx].replies[2].time} ✓✓
                    </div>
                  </>
                )}
              </div>

              <div className="relative w-full max-w-[300px] h-[62px] flex items-center justify-between gap-3 rounded-2xl border border-[#F1F5F9] bg-white px-4 py-3 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]">
                <span aria-hidden="true" className="hidden lg:flex items-center justify-center absolute -left-1.5 top-1/2 -translate-y-1/2 z-30 h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A34A]" />
                </span>
                {replyTypedChars === 0 ? (
                  <div className="flex items-center gap-1.5 mx-auto">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <img src="/images/indian-4.jpg" alt="Ananya" className="h-8 w-8 shrink-0 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-semibold text-[#0B1226] min-h-[16px]">
                          {broadcastTemplates[broadcastIdx].replies[3].text.slice(0, replyTypedChars)}
                          {typedChars >= broadcastTemplates[broadcastIdx].message.length &&
                            replyTypedChars < broadcastTemplates[broadcastIdx].replies[3].text.length && (
                              <span className="inline-block w-0.5 h-3 bg-[#16A34A] ml-0.5 align-middle animate-pulse" />
                            )}
                        </div>
                        <div className="text-[10px] text-[#64748B]">{broadcastTemplates[broadcastIdx].replies[3].time}</div>
                      </div>
                    </div>
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                      <path fill="#25D366" d="M24 4C12.95 4 4 12.95 4 24c0 3.63.97 7.03 2.66 9.96L4 44l10.29-2.61A19.9 19.9 0 0 0 24 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"/>
                      <path fill="#FFFFFF" d="M33.6 28.4c-.5-.25-2.95-1.45-3.4-1.62-.46-.17-.79-.25-1.12.25-.33.5-1.29 1.62-1.58 1.95-.29.33-.58.37-1.08.12-.5-.25-2.11-.78-4.02-2.48-1.49-1.33-2.49-2.97-2.78-3.47-.29-.5-.03-.77.22-1.02.22-.22.5-.58.75-.87.25-.29.33-.5.5-.83.17-.33.08-.62-.04-.87-.12-.25-1.12-2.7-1.54-3.7-.4-.97-.82-.84-1.12-.85h-.96c-.33 0-.87.12-1.33.62-.46.5-1.74 1.7-1.74 4.15s1.79 4.81 2.04 5.14c.25.33 3.52 5.38 8.53 7.54 1.19.51 2.12.82 2.85 1.05 1.2.38 2.29.33 3.15.2.96-.14 2.95-1.21 3.37-2.37.41-1.16.41-2.16.29-2.37-.12-.21-.46-.33-.96-.58z"/>
                    </svg>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Middle 5-Step Flow: Audience -> Broadcast -> Engage -> Automate -> Grow */}
          <div className="mt-8 flex flex-wrap items-start justify-center gap-3 sm:gap-5">
            {[
              { label: 'Audience', icon: Users },
              { label: 'Broadcast', icon: Send },
              { label: 'Engage', icon: MessageSquare },
              { label: 'Automate', icon: Bot },
              { label: 'Grow', icon: BarChart3 },
            ].map((step, idx, arr) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.label}>
                  <div className="flex flex-col items-center gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#16A34A] shadow-[0_8px_20px_-6px_rgba(22,163,74,0.2)]">
                      <Icon className="h-5 w-5 fill-[#16A34A]/15 stroke-[2.2]" />
                    </span>
                    <span className="text-[11px] font-semibold text-[#1E293B]">
                      {step.label}
                    </span>
                  </div>
                  {idx < arr.length - 1 && (
                    <svg className="hidden sm:block h-4 w-16 mt-4 text-[#22C55E]" viewBox="0 0 64 16" fill="none" aria-hidden="true">
                      <path d="M2 8 H58" stroke="currentColor" strokeWidth="1.6" className="animate-dash-flow" />
                      <path d="M54 4 L60 8 L54 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom Analytics Bar */}
          <div className="mt-10 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-[#F1F5F9] bg-[#FAFAFA]/80 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                      <Send className="h-3 w-3" />
                    </span>
                    <span>Delivered</span>
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold text-[#0B1226]">
                    98.6% <span className="text-[#16A34A] text-base">↑</span>
                  </div>
                  <svg className="mt-2 h-5 w-full" viewBox="0 0 96 20" fill="none">
                    <path d="M2 16 Q 16 14, 28 10 T 56 12 T 94 3" stroke="#16A34A" strokeWidth="2" strokeLinecap="round">
                      <animate attributeName="d" dur="3s" repeatCount="indefinite" values="M2 16 Q 16 14, 28 10 T 56 12 T 94 3;M2 14 Q 16 10, 28 13 T 56 8 T 94 4;M2 16 Q 16 14, 28 10 T 56 12 T 94 3" />
                    </path>
                  </svg>
                </div>
                <div className="rounded-2xl border border-[#F1F5F9] bg-[#FAFAFA]/80 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                      <Sparkles className="h-3 w-3" />
                    </span>
                    <span>Opened</span>
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold text-[#0B1226]">
                    76.3% <span className="text-[#16A34A] text-base">↑</span>
                  </div>
                  <svg className="mt-2 h-5 w-full" viewBox="0 0 96 20" fill="none">
                    <path d="M2 15 Q 20 18, 36 11 T 68 9 T 94 4" stroke="#16A34A" strokeWidth="2" strokeLinecap="round">
                      <animate attributeName="d" dur="3.4s" repeatCount="indefinite" values="M2 15 Q 20 18, 36 11 T 68 9 T 94 4;M2 13 Q 20 14, 36 14 T 68 6 T 94 3;M2 15 Q 20 18, 36 11 T 68 9 T 94 4" />
                    </path>
                  </svg>
                </div>
                <div className="rounded-2xl border border-[#F1F5F9] bg-[#FAFAFA]/80 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                      <MessageSquare className="h-3 w-3" />
                    </span>
                    <span>Replies</span>
                  </div>
                  <div className="mt-2 font-display text-2xl font-extrabold text-[#0B1226]">
                    42.8% <span className="text-[#16A34A] text-base">↑</span>
                  </div>
                  <svg className="mt-2 h-5 w-full" viewBox="0 0 96 20" fill="none">
                    <path d="M2 16 Q 18 12, 34 14 T 66 7 T 94 4" stroke="#16A34A" strokeWidth="2" strokeLinecap="round">
                      <animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M2 16 Q 18 12, 34 14 T 66 7 T 94 4;M2 14 Q 18 16, 34 10 T 66 9 T 94 3;M2 16 Q 18 12, 34 14 T 66 7 T 94 4" />
                    </path>
                  </svg>
                </div>
              </div>

              <div className="lg:col-span-5 relative flex items-center lg:border-l lg:border-[#E2E8F0] lg:pl-6">
                <svg className="h-24 w-full" viewBox="0 0 320 88" fill="none" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="growthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path d="M4 78 C 35 80, 55 46, 88 46 C 120 46, 138 58, 168 48 C 200 38, 232 24, 314 6" stroke="#16A34A" strokeWidth="1.5" fill="none" />
                  <path d="M4 78 C 35 80, 55 46, 88 46 C 120 46, 138 58, 168 48 C 200 38, 232 24, 314 6 V 84 H 4 Z" fill="url(#growthAreaGrad)" />
                  <circle cx="36" cy="67.5" r="4" fill="#16A34A">
                    <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="88" cy="46" r="4" fill="#16A34A">
                    <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" begin="0.3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="168" cy="48" r="4" fill="#16A34A">
                    <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" begin="0.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="235" cy="27" r="4" fill="#16A34A">
                    <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" begin="0.9s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="314" cy="6" r="4.5" fill="#16A34A" />
                  <circle r="3" fill="#22C55E">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M4 78 C 35 80, 55 46, 88 46 C 120 46, 138 58, 168 48 C 200 38, 232 24, 314 6" />
                  </circle>
                  <circle cx="314" cy="6" r="8" fill="#22C55E" opacity="0.35">
                    <animate attributeName="r" values="4.5;11;4.5" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
                <div className="absolute right-2 bottom-1 rounded-xl border border-[#DCFCE7] bg-white/95 px-3.5 py-2 text-right shadow-md backdrop-blur-xs">
                  <div className="text-[10px] font-medium text-[#475569]">Business Growth</div>
                  <div className="font-display text-base font-extrabold text-[#16A34A]">
                    +38.6% ↑
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Simple Steps Section */}
      <section className="py-20 bg-[#F4F5F7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] leading-[1.18]">
              <span className="relative inline-block px-1.5">
                <span aria-hidden="true" className="pointer-events-none absolute -left-0.5 -top-0.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#86EFAC]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-0.5 -top-0.5 h-2.5 w-2.5 border-r-2 border-t-2 border-[#86EFAC]" />
                <span aria-hidden="true" className="pointer-events-none absolute -left-0.5 -bottom-0.5 h-2.5 w-2.5 border-l-2 border-b-2 border-[#86EFAC]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 border-r-2 border-b-2 border-[#86EFAC]" />
                Launch
              </span>{' '}
              Your WhatsApp
              <br />
              Automation In{' '}
              <span className="inline-block rounded-md bg-[#DCFCE7] px-2.5 py-0.5 text-[#25D366]">
                3 Simple Steps
              </span>
            </h2>
            <p className="mt-4 text-sm text-[#64748B] leading-relaxed">
              Kickstart your WhatsApp marketing &amp; AI agent journey with ready-to-use
              workflows. No waiting, no stress.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Step 1 */}
            <div className="relative">
              <div className="hidden md:flex items-center gap-1.5 mb-2 ml-16 text-xs font-medium text-[#64748B]">
                <span>Step 1</span>
                <svg className="h-5 w-5 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 6c6 0 10 4 10 12m0 0l-3-3m3 3l3-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
                <div className="rounded-xl bg-[#F3F4F6] p-4 h-60 flex flex-col justify-between">
                  <div className="flex items-end justify-end gap-2">
                    <div className="rounded-2xl rounded-br-xs bg-gradient-to-r from-[#25D366] to-[#0D5EFF] px-3 py-2 text-[10px] text-white leading-snug max-w-[82%] shadow-xs">
                      Hey, we want to automate our WhatsApp campaigns &amp; customer replies on autopilot.
                    </div>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[10px] font-bold text-white">
                      M
                    </span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[10px] font-bold text-white">
                      AI
                    </span>
                    <div className="rounded-2xl rounded-bl-xs bg-white px-3 py-2 text-[10px] text-[#1E293B] leading-snug max-w-[82%] shadow-2xs">
                      Hey! Connect your WhatsApp Business number &amp; launch in minutes.
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-[10px] italic text-[#25D366] font-medium">Typing...</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[10px] font-bold text-white">
                      M
                    </span>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Connect with us
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Tell us your goals &amp; niche, we will match you with high-converting WhatsApp workflows.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
                <div className="rounded-xl bg-[#F3F4F6] p-3 h-60 overflow-hidden">
                  <div className="rounded-xl bg-white p-3 shadow-2xs h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                        <Sparkles className="h-3.5 w-3.5 text-[#25D366]" />
                        <span>Searching workflows...</span>
                      </div>
                      <div className="mt-0.5 text-[9px] text-[#64748B]">
                        16+ ready WhatsApp flows found
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { name: 'Broadcast Sale', sub: 'Bulk Campaigns', tag: 'Sales' },
                        { name: 'AI Support Bot', sub: '24×7 Replies', tag: 'Support' },
                        { name: 'Cart Recovery', sub: 'Auto Follow-up', tag: 'Cart' },
                        { name: 'Order Alerts', sub: 'Instant Updates', tag: 'Alerts' },
                      ].map((item) => (
                        <div key={item.name} className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-1.5">
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0FDF4] text-[10px] font-bold text-[#25D366]">
                              {item.name[0]}
                            </span>
                            <div>
                              <div className="text-[10px] font-bold text-[#0F172A] leading-none">{item.name}</div>
                              <div className="text-[8px] text-[#64748B] mt-0.5">{item.sub}</div>
                            </div>
                          </div>
                          <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[8px] font-semibold text-[#16A34A]">
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Choose your workflow
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Browse through our available WhatsApp templates and pick one that aligns with your goals.
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center gap-1.5 mt-3 text-xs font-medium text-[#64748B]">
                <span>Step 2</span>
                <svg className="h-5 w-5 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 18c6 0 10-4 10-12m0 0l-3 3m3-3l3 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="hidden md:flex items-center justify-end gap-1.5 mb-2 mr-16 text-xs font-medium text-[#64748B]">
                <svg className="h-5 w-5 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M20 6c-6 0-10 4-10 12m0 0l-3-3m3 3l3-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Step 3</span>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
                <div className="rounded-xl bg-[#F3F4F6] p-4 h-60 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="flex items-center justify-center gap-2 opacity-80">
                    <div className="h-24 w-20 -rotate-6 rounded-xl bg-gradient-to-br from-[#DCFCE7] to-white shadow-sm border border-white" />
                    <div className="h-28 w-22 z-10 rounded-xl bg-gradient-to-br from-[#F0FDF4] to-white shadow-md border border-white flex flex-col items-center justify-center p-3">
                      <div className="h-1.5 w-10 rounded-full bg-[#86EFAC]" />
                      <div className="mt-2 h-1.5 w-12 rounded-full bg-[#BBF7D0]" />
                    </div>
                  </div>
                  <div className="-mt-6 z-20 -rotate-2 rounded-xl bg-white px-3.5 py-2.5 shadow-lg border border-[#E5E7EB] flex items-center gap-2.5 w-[92%]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#25D366]">
                      <Send className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#0F172A]">Congratulations!</div>
                      <div className="text-[9px] text-[#64748B] truncate">
                        Your WhatsApp AI automation is live...
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Instant launch
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Once setup is complete, your WhatsApp AI automation goes live instantly. Fully yours!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful Features 2x2 Bento Grid (Below 3 Simple Steps) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1226] leading-[1.18]">
              Meet Your AI Team for <span className="text-[#25D366]">WhatsApp</span> Marketing
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Designed to simplify your WhatsApp workflow, our powerful features help you manage campaigns and leads effortlessly and efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Simple Campaign Management */}
            <div className="group rounded-3xl border border-[#E5EAF2]/80 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#86EFAC] hover:shadow-[0_20px_50px_-15px_rgba(37,211,102,0.16)]">
              <div className="relative h-80 flex flex-col items-center justify-center">
                <div className="w-[78%] rounded-2xl bg-white/80 p-3 shadow-xs border border-white flex items-center justify-between opacity-70 -mb-3">
                  <div className="flex items-center gap-2 text-[11px] text-[#64748B] font-medium">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center text-[9px]">✓</span>
                    <span>Audience Sync</span>
                  </div>
                  <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[9px] text-[#64748B]">Feb 20</span>
                </div>
                <div className="z-10 w-[90%] rounded-2xl bg-white p-4 shadow-md border border-[#E2E8F0]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B1226]">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366] text-white text-[10px]">✓</span>
                      <span>WhatsApp Broadcast</span>
                    </div>
                    <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[10px] text-[#64748B]">Feb 20</span>
                  </div>
                  <div className="mt-1.5 text-[11px] text-[#64748B]">Campaigns</div>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-semibold text-[#DC2626]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                    High Priority
                  </div>
                </div>
                <div className="w-[76%] rounded-2xl bg-white/80 p-2.5 shadow-xs border border-white flex items-center justify-center opacity-70 -mt-2">
                  <span className="text-[10px] text-[#64748B] font-medium">• Normal</span>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <strong className="font-bold text-[#0B1226]">Simple Campaign Management</strong> Effortlessly create, organize, and prioritize WhatsApp broadcasts with an intuitive interface.
                </p>
              </div>
            </div>

            {/* Card 2: Smart Scheduling */}
            <div className="group rounded-3xl border border-[#E5EAF2]/80 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#86EFAC] hover:shadow-[0_20px_50px_-15px_rgba(37,211,102,0.16)]">
              <div className="relative h-80 overflow-hidden flex items-end justify-center">
                <div className="w-[190px] rounded-t-[28px] border-[5px] border-b-0 border-[#0F172A] bg-white p-3 pb-6 shadow-lg">
                  <div className="mx-auto mb-2 h-3 w-12 rounded-full bg-[#0F172A]" />
                  <div className="text-[9px] text-[#64748B]">Thu, 20 February</div>
                  <div className="text-[11px] font-bold text-[#0B1226]">Good morning, Rona 🔥</div>
                  <div className="mt-2 grid grid-cols-3 gap-1 text-center">
                    <div className="rounded-lg bg-[#F8FAFC] p-1.5"><div className="text-[10px] font-bold">10</div></div>
                    <div className="rounded-lg bg-[#F8FAFC] p-1.5"><div className="text-[10px] font-bold">0</div></div>
                    <div className="rounded-lg bg-[#F8FAFC] p-1.5"><div className="text-[10px] font-bold">4</div></div>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[9px] font-medium text-[#1E293B]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                      <span className="truncate">Campaign Review</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] text-[#64748B]">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                      <span className="truncate">Follow-up Flow</span>
                    </div>
                  </div>
                </div>
                <div className="absolute right-2 top-8 rounded-xl bg-white px-3 py-2 shadow-md border border-[#E2E8F0] flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A] text-xs">⏱</span>
                  <div>
                    <div className="text-[8px] text-[#64748B]">Scheduled this week</div>
                    <div className="text-[11px] font-bold text-[#0B1226]">12:09:07</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <strong className="font-bold text-[#0B1226]">Smart Scheduling</strong> Set due dates, recurring campaigns, and get automated reminders to stay on track.
                </p>
              </div>
            </div>

            {/* Card 3: Seamless Collaboration */}
            <div className="group rounded-3xl border border-[#E5EAF2]/80 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#86EFAC] hover:shadow-[0_20px_50px_-15px_rgba(37,211,102,0.16)]">
              <div className="relative h-80 overflow-hidden flex items-end justify-center">
                <div className="w-[190px] rounded-t-[28px] border-[5px] border-b-0 border-[#0F172A] bg-white p-3 pb-6 shadow-lg">
                  <div className="mx-auto mb-2 h-3 w-12 rounded-full bg-[#0F172A]" />
                  <div className="text-[11px] font-bold text-[#0B1226]">My inbox</div>
                  <div className="mt-2 space-y-2">
                    <div className="rounded-lg bg-[#F8FAFC] p-2">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#0B1226]">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                        <span>VIP Lead Inquiry</span>
                      </div>
                      <div className="mt-0.5 text-[8px] text-[#64748B]">Assigned to Priya</div>
                    </div>
                    <div className="rounded-lg bg-[#F8FAFC] p-2">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#0B1226]">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                        <span>Order #MT7842</span>
                      </div>
                      <div className="mt-0.5 text-[8px] text-[#64748B]">Assigned to Rahul</div>
                    </div>
                  </div>
                </div>
                <div className="absolute right-3 top-10 rounded-full bg-white px-2.5 py-1.5 shadow-md border border-[#E2E8F0] flex items-center -space-x-1.5">
                  <img src="/images/indian-1.jpg" alt="Team 1" className="h-6 w-6 rounded-full object-cover ring-2 ring-white" />
                  <img src="/images/indian-2.jpg" alt="Team 2" className="h-6 w-6 rounded-full object-cover ring-2 ring-white" />
                  <img src="/images/indian-3.jpg" alt="Team 3" className="h-6 w-6 rounded-full object-cover ring-2 ring-white" />
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[10px] font-bold text-[#16A34A] ring-2 ring-white">✓</span>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <strong className="font-bold text-[#0B1226]">Seamless Collaboration</strong> Assign chats, share progress, and communicate effortlessly with your team.
                </p>
              </div>
            </div>

            {/* Card 4: Real-Time Notifications */}
            <div className="group rounded-3xl border border-[#E5EAF2]/80 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#86EFAC] hover:shadow-[0_20px_50px_-15px_rgba(37,211,102,0.16)]">
              <div className="relative h-80 flex items-center justify-center">
                <div className="w-[88%] rounded-2xl bg-white p-4 shadow-md border border-[#E2E8F0]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16A34A] text-xs font-bold">
                      🔔
                    </span>
                    <div>
                      <div className="text-[9px] text-[#64748B]">Goals</div>
                      <div className="text-xs font-bold text-[#0B1226]">Live Campaign Alerts</div>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5 border border-[#F1F5F9]">
                      <div className="text-[9px] text-[#64748B]">Sent</div>
                      <div className="text-sm font-extrabold text-[#0B1226]">10K</div>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5 border border-[#F1F5F9]">
                      <div className="text-[9px] text-[#64748B]">Saved</div>
                      <div className="text-sm font-extrabold text-[#0B1226]">10h</div>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5 border border-[#F1F5F9]">
                      <div className="text-[9px] text-[#64748B]">Flows</div>
                      <div className="text-sm font-extrabold text-[#16A34A]">5</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <strong className="font-bold text-[#0B1226]">Real-Time Notifications</strong> Stay informed with instant alerts on campaign updates, replies, and team activities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Industry Solutions"
              title="Built for Businesses Across Every Industry."
              description="Tailor WhatsApp marketing and AI automation workflows to fit your industry's customer journey."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Reveal key={ind.name} delay={idx * 0.04}>
                  <Link
                    href="/solutions"
                    className="group flex h-full flex-col rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#16A34A]/40 hover:shadow-md"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101B35]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                      {ind.description}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 bg-[#F0FDF4]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeader
              eyebrow="Integrations"
              title="Connect Your Business Communication Ecosystem."
              description="Designed to fit alongside your existing CRM, e-commerce, and productivity tools. Integration availability varies by plan and roadmap."
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {[
              'CRM Placeholder',
              'E-commerce Placeholder',
              'Helpdesk Placeholder',
              'Payments Placeholder',
              'Forms Placeholder',
              'Webhooks Placeholder',
            ].map((item) => (
              <div
                key={item}
                className="flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E5EAF2] bg-white p-3 text-xs font-semibold text-[#101B35]"
              >
                <Layers className="h-4 w-4 text-[#16A34A]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button variant="outline" to="/integrations">
              Explore Integrations Directory
            </Button>
          </div>
        </div>
      </section>

      {/* Why Maitri AI */}
      <section className="py-20 bg-[#101B35] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200 mb-4">
              Why Maitri AI?
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              More Than Bulk Messaging. A Complete Communication Platform.
            </h2>
            <p className="mt-4 text-slate-300 text-base leading-relaxed">
              Maitri AI brings together campaigns, AI conversations, and
              audience management so your team can focus on building customer
              relationships.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Unified WhatsApp Marketing',
                desc: 'Manage broadcasts, templates, and audience segments from one place.',
              },
              {
                title: 'Smarter Customer Communication',
                desc: 'Keep every conversation organized with shared context and labels.',
              },
              {
                title: 'Automated Follow-ups',
                desc: 'Reduce manual effort with scheduled reminders and trigger flows.',
              },
              {
                title: 'AI-Powered Conversations',
                desc: 'Answer common questions instantly and route complex queries to agents.',
              },
              {
                title: 'Organized Audience Management',
                desc: 'Group contacts by interest, stage, or campaign history.',
              },
              {
                title: 'Actionable Campaign Insights',
                desc: 'Review delivery, read, and reply metrics to refine your messaging.',
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Pricing"
              title="Simple Plans. Smarter Communication."
              description="Illustrative pricing placeholders below. Contact our team for tailored plan details."
            />
          </Reveal>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${!yearly ? 'text-[#101B35]' : 'text-[#64748B]'
                }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              onClick={() => setYearly(!yearly)}
              className="relative inline-flex h-7 w-12 items-center rounded-full bg-[#16A34A] transition-colors cursor-pointer"
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${yearly ? 'translate-x-6' : 'translate-x-1'
                  }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${yearly ? 'text-[#101B35]' : 'text-[#64748B]'
                }`}
            >
              Yearly{' '}
              <span className="ml-1 rounded-full bg-[#F0FDF4] px-2 py-0.5 text-xs font-semibold text-[#16A34A]">
                Illustrative
              </span>
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Starter',
                price: yearly ? '$29' : '$39',
                desc: 'For growing teams starting with WhatsApp campaigns.',
                features: [
                  'WhatsApp Campaign Builder',
                  'Contact & Group Management',
                  'Basic Campaign Analytics',
                  'Standard Support',
                ],
                featured: false,
              },
              {
                name: 'Growth',
                price: yearly ? '$79' : '$99',
                desc: 'For businesses automating conversations and follow-ups.',
                features: [
                  'Everything in Starter',
                  'AI Chatbot & FAQ Automation',
                  'Automated Follow-up Workflows',
                  'Campaign Scheduling',
                ],
                featured: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                desc: 'For high-volume teams with custom workflow needs.',
                features: [
                  'Everything in Growth',
                  'Custom Team Onboarding',
                  'Dedicated Account Support',
                  'Custom Integration Planning',
                ],
                featured: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${plan.featured
                  ? 'border-[#16A34A] bg-[#F0FDF4]/50 shadow-lg shadow-[#16A34A]/10'
                  : 'border-[#E5EAF2] bg-white'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-[#101B35]">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-[#16A34A] px-2.5 py-0.5 text-xs font-semibold text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold text-[#101B35]">
                      {plan.price}
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-sm text-[#64748B]">
                        /mo (placeholder)
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[#64748B]">{plan.desc}</p>
                  <ul className="mt-6 space-y-3 text-sm text-[#111827]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#16A34A]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <Button
                    variant={plan.featured ? 'primary' : 'outline'}
                    to="/pricing"
                    className="w-full"
                  >
                    {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="py-20 bg-[#F0FDF4]/60"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Everything you need to know about Maitri AI."
          />

          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#E5EAF2] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#101B35] hover:bg-[#FAFBFD] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#16A34A]' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E5EAF2] px-5 py-4 text-sm text-[#64748B] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#101B35] px-6 py-14 text-center text-white shadow-xl sm:px-12">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Make Every WhatsApp Conversation Count?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
              Bring your marketing and customer communication together with
              Maitri AI.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" size="lg" to="/contact">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="white" size="lg" to="/contact">
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;

