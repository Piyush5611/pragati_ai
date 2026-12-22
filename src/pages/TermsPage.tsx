import React from 'react';
import { PageMeta } from '../components/layout/PageMeta';

export const TermsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Terms & Conditions — Pragati AI"
        description="Terms and Conditions placeholder for Pragati AI."
      />
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="font-display text-3xl font-bold text-[#101B35]">
            Terms & Conditions
          </h1>
          <p className="text-sm text-[#64748B]">
            This is a placeholder Terms & Conditions page for the Pragati AI
            marketing website. Replace this content with your finalized legal
            terms before production launch.
          </p>
          <div className="space-y-4 text-sm text-[#111827] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#101B35]">
              1. Platform Usage
            </h2>
            <p className="text-[#64748B]">
              Terms governing acceptable use of the Pragati AI platform and
              compliance with messaging policies will be documented here.
            </p>
            <h2 className="font-display text-lg font-bold text-[#101B35]">
              2. Service Availability
            </h2>
            <p className="text-[#64748B]">
              Terms regarding service availability, subscriptions, and
              limitations of liability will be documented here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsPage;

