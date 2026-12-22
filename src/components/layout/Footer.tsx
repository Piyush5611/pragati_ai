'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '../ui/Logo';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { label: 'WhatsApp Campaigns', to: '/features#campaigns' },
      { label: 'AI Chatbot', to: '/features#chatbot' },
      { label: 'Automation', to: '/features#automation' },
      { label: 'Contact Management', to: '/features#contacts' },
      { label: 'Analytics', to: '/features#analytics' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'E-commerce', to: '/solutions#ecommerce' },
      { label: 'Real Estate', to: '/solutions#real-estate' },
      { label: 'Education', to: '/solutions#education' },
      { label: 'Healthcare', to: '/solutions#healthcare' },
      { label: 'Agencies', to: '/solutions#agencies' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', to: '/about' },
      { label: 'FAQs', to: '/#faq' },
      { label: 'Help Center', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#101B35] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="Pragati AI Home">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              AI-Powered WhatsApp Marketing & Automation Platform. Every Conversation. An Opportunity to Grow.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {['LinkedIn', 'X / Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#social-placeholder"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${social} (placeholder link)`}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.to}
                        className="text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Pragati AI. All rights reserved.</p>
          <p>WhatsApp Marketing & AI Customer Communication Platform</p>
        </div>
      </div>
    </footer>
  );
};
