import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { CampaignMockup } from '../components/mockups/CampaignMockup';
import { SchedulerMockup } from '../components/mockups/SchedulerMockup';
import { ChatbotMockup } from '../components/mockups/ChatbotMockup';
import { WorkflowMockup } from '../components/mockups/WorkflowMockup';
import { ContactsMockup } from '../components/mockups/ContactsMockup';
import { AnalyticsMockup } from '../components/mockups/AnalyticsMockup';

const featureSections = [
  {
    id: 'campaigns',
    eyebrow: 'WhatsApp Bulk Campaigns',
    title: 'Reach Audiences at Scale with Targeted Broadcasts',
    desc: 'Create personalized WhatsApp campaigns, select specific audience segments, preview messages before sending, and track delivery.',
    benefits: [
      'Broadcast campaigns to segmented contact groups',
      'Personalize messages with dynamic customer fields',
      'Preview templates before launching',
    ],
    mockup: <CampaignMockup />,
  },
  {
    id: 'scheduling',
    eyebrow: 'Campaign Scheduling',
    title: 'Plan Campaigns Ahead of Time',
    desc: 'Schedule WhatsApp broadcasts in advance so your promotions, reminders, and updates go out at the right moment.',
    benefits: [
      'Calendar view of upcoming scheduled campaigns',
      'Clear status indicators for queued and draft broadcasts',
      'Consistent communication without manual sending',
    ],
    mockup: <SchedulerMockup />,
  },
  {
    id: 'chatbot',
    eyebrow: 'AI Chatbot',
    title: 'Instant, Automated Customer Conversations',
    desc: 'Answer frequently asked questions 24/7 with an AI-powered chatbot and seamlessly hand off complex inquiries to human agents.',
    benefits: [
      '24/7 automated responses to common queries',
      'Structured FAQ and lead qualification flows',
      'Smooth human handoff when needed',
    ],
    mockup: <ChatbotMockup />,
  },
  {
    id: 'automation',
    eyebrow: 'Automated Follow-ups',
    title: 'Never Let a Customer Inquiry Go Cold',
    desc: 'Set up automated follow-up sequences triggered by customer messages or campaign interactions.',
    benefits: [
      'Automated welcome messages for new inquiries',
      'Timed follow-ups when customers do not reply',
      'Consistent lead nurturing without manual effort',
    ],
    mockup: <WorkflowMockup />,
  },
  {
    id: 'contacts',
    eyebrow: 'Contact & Audience Segmentation',
    title: 'Organize Contacts and Segment Smarter',
    desc: 'Maintain a clean WhatsApp contact database with custom groups, customer labels, and targeted segmentation.',
    benefits: [
      'Centralized contact directory',
      'Custom groups and intent labels',
      'Targeted messaging for higher relevance',
    ],
    mockup: <ContactsMockup />,
  },
  {
    id: 'analytics',
    eyebrow: 'Campaign Analytics',
    title: 'Measure Delivery, Reads, and Replies',
    desc: 'Understand how your WhatsApp campaigns perform with clear engagement metrics and illustrative visual reports.',
    benefits: [
      'Delivery, read, and response rate tracking',
      'Campaign comparison over time',
      'Actionable insights to refine messaging',
    ],
    mockup: <AnalyticsMockup />,
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Features — Pragati AI"
        description="Explore Pragati AI features: WhatsApp bulk campaigns, AI chatbots, automated follow-ups, contact segmentation, scheduling, and analytics."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="Platform Features"
            title="Everything You Need for WhatsApp Marketing & Automation"
            description="From bulk broadcasts to AI-powered conversations and analytics, Pragati AI unifies your customer communication."
          />
          <div className="mt-8 flex justify-center gap-3">
            <Button variant="primary" size="lg" href="https://app.pragatiai.kalaakchar.in/register">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" to="/pricing">
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      <div className="divide-y divide-[#E5EAF2]">
        {featureSections.map((sec, idx) => (
          <section
            key={sec.id}
            id={sec.id}
            className={`py-16 lg:py-20 ${idx % 2 === 1 ? 'bg-[#FAFBFD]' : 'bg-white'}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SectionHeader
                    align="left"
                    eyebrow={sec.eyebrow}
                    title={sec.title}
                    description={sec.desc}
                  />
                  <ul className="space-y-2.5 text-sm text-[#111827]">
                    {sec.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className="h-5 w-5 shrink-0 text-[#16A34A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Button variant="outline" to="/contact">
                      Book a Demo
                    </Button>
                  </div>
                </div>
                <div
                  className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  {sec.mockup}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

export default FeaturesPage;

