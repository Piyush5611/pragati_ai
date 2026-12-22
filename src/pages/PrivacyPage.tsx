import React from 'react';
import { PageMeta } from '../components/layout/PageMeta';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Privacy Policy — Pragati AI"
        description="Privacy Policy placeholder for Pragati AI."
      />
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="font-display text-3xl font-bold text-[#101B35]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#64748B]">
            This is a placeholder Privacy Policy page for the Pragati AI
            marketing website. Replace this content with your finalized legal
            privacy policy before production launch.
          </p>
          <div className="space-y-4 text-sm text-[#111827] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#101B35]">
              1. Information Collection
            </h2>
            <p className="text-[#64748B]">
              Details regarding how contact information and platform usage data
              are collected and processed will be documented here.
            </p>
            <h2 className="font-display text-lg font-bold text-[#101B35]">
              2. Data Protection
            </h2>
            <p className="text-[#64748B]">
              Details regarding data security practices, retention, and user
              rights will be documented here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPage;

