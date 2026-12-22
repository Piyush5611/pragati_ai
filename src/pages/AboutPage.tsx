import React from 'react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About Us — Pragati AI"
        description="Learn about Pragati AI's mission, vision, and approach to AI-powered WhatsApp marketing and customer communication."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="About Pragati AI"
            title="Every Conversation. An Opportunity to Grow."
            description="Pragati AI is an AI-powered WhatsApp Marketing & Automation Platform built to help businesses communicate with clarity, speed, and consistency."
          />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#101B35]">
              Why Pragati AI Exists
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              Businesses today rely on WhatsApp to connect with customers, yet
              many teams still manage broadcasts, follow-ups, and support
              inquiries manually across disconnected tools. Pragati AI brings
              these workflows together into a single, structured platform.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E5EAF2] bg-[#FAFBFD] p-6 space-y-2">
              <h3 className="font-display text-lg font-bold text-[#101B35]">
                Our Mission
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                To empower businesses of all sizes to turn everyday WhatsApp
                conversations into structured, responsive, and measurable
                customer relationships.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5EAF2] bg-[#FAFBFD] p-6 space-y-2">
              <h3 className="font-display text-lg font-bold text-[#101B35]">
                Our Vision
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                A world where every business can deliver timely, helpful, and
                personalized communication at scale without losing the human
                touch.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#101B35]">
                Want to see Pragati AI in action?
              </h3>
              <p className="text-sm text-[#64748B]">
                Connect with our team for a guided product walkthrough.
              </p>
            </div>
            <Button variant="primary" to="/contact">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;

