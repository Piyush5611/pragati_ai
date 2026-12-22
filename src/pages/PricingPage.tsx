'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export const PricingPage: React.FC = () => {
  const [yearly, setYearly] = useState(true);

  const plans = [
    {
      name: 'Starter',
      price: yearly ? '$29' : '$39',
      desc: 'For small teams getting started with WhatsApp campaigns.',
      features: [
        'WhatsApp Campaign Builder',
        'Contact & Group Management',
        'Basic Campaign Analytics',
        'Standard Email Support',
      ],
      featured: false,
    },
    {
      name: 'Growth',
      price: yearly ? '$79' : '$99',
      desc: 'For growing businesses automating conversations and follow-ups.',
      features: [
        'Everything in Starter',
        'AI Chatbot & FAQ Automation',
        'Automated Follow-up Workflows',
        'Campaign Scheduling',
        'Priority Support',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'For organizations with custom volume and onboarding needs.',
      features: [
        'Everything in Growth',
        'Custom Team Onboarding',
        'Dedicated Account Support',
        'Custom Integration Planning',
      ],
      featured: false,
    },
  ];

  return (
    <>
      <PageMeta
        title="Pricing — Pragati AI"
        description="Explore Pragati AI pricing plans for WhatsApp marketing, AI chatbots, and automated follow-ups."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="Pricing"
            title="Simple Plans. Smarter Communication."
            description="All prices and limits shown below are illustrative placeholders. Contact our team for finalized plan details."
          />

          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${
                !yearly ? 'text-[#101B35]' : 'text-[#64748B]'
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
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  yearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                yearly ? 'text-[#101B35]' : 'text-[#64748B]'
              }`}
            >
              Yearly
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  plan.featured
                    ? 'border-[#16A34A] bg-[#F0FDF4]/50 shadow-lg shadow-[#16A34A]/10'
                    : 'border-[#E5EAF2] bg-white'
                }`}
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-[#101B35]">
                    {plan.name}
                  </h2>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold text-[#101B35]">
                      {plan.price}
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-sm text-[#64748B]">/mo (placeholder)</span>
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
                    to="/contact"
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
    </>
  );
};

export default PricingPage;

