'use client';

import React from 'react';
import {
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Plane,
  Briefcase,
  UtensilsCrossed,
  Car,
  Check,
  ArrowRight,
} from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { openDemoModal } from '../components/ui/BookDemoModal';

const solutions = [
  {
    id: 'ecommerce',
    title: 'E-commerce & D2C',
    icon: ShoppingBag,
    desc: 'Promote your products, launch offers and engage shoppers through personalized WhatsApp campaigns and AI-powered conversations.',
    useCases: [
      'Broadcast new products, collections and promotional offers.',
      'Answer product, pricing and availability enquiries with AI.',
      'Capture interested shoppers and automate follow-ups.',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    icon: Building2,
    desc: 'Capture property inquiries, share project brochures, and schedule site visits automatically.',
    useCases: [
      'Instant AI responses to property inquiries',
      'Answer property, pricing and location enquiries with AI.',
      'Site visit scheduling and reminders',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    desc: 'Promote courses, handle admission enquiries and connect with prospective students through WhatsApp marketing and automation.',
    useCases: [
      'Broadcast course details, admission offers and announcements.',
      'Answer course, fee and eligibility questions with AI.',
      'Capture prospective student leads for follow-ups.',
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: HeartPulse,
    desc: 'Promote healthcare services, answer common patient enquiries and simplify communication through WhatsApp automation.',
    useCases: [
      'Broadcast healthcare services, special offers and important updates.',
      'Answer common questions about services and clinic information.',
      'Organize patient enquiries and automate follow-up messages.',
    ],
  },
  {
    id: 'restaurants',
    title: 'Restaurants & Cafes',
    icon: UtensilsCrossed,
    desc: 'Promote your menu, share special offers and engage customers through personalized WhatsApp campaigns and automated replies.',
    useCases: [
      'Broadcast daily specials, new menus and seasonal offers.',
      'Share menu and product information through AI responses.',
      'Handle customer enquiries about orders and reservations.',
    ],
  },
  {
    id: 'automobile',
    title: 'Automobile & Dealerships',
    icon: Car,
    desc: 'Promote vehicle launches, share model information and connect with potential buyers through WhatsApp campaigns and AI conversations.',
    useCases: [
      'Broadcast new vehicle launches and promotional offers.',
      'Answer questions about models, features and pricing.',
      'Capture interested buyers and organize sales enquiries.',
    ],
  },
  {
    id: 'hospitality',
    title: 'Travel & Hospitality',
    icon: Plane,
    desc: 'Promote travel packages, share destination information and engage potential travellers through WhatsApp campaigns and AI assistance.',
    useCases: [
      'Broadcast holiday packages and seasonal travel offers.',
      'Answer destination, package and pricing enquiries.',
      'Capture travel leads and automate customer follow-ups.',
    ],
  },
  {
    id: 'agencies',
    title: 'Marketing Agencies',
    icon: Briefcase,
    desc: 'Manage client WhatsApp campaigns, organize audiences and automate customer communication from one centralized platform.',
    useCases: [
      'Create targeted campaigns for client businesses.',
      'Organize contacts and segment campaign audiences.',
      'Track message delivery, engagement and campaign performance.',
    ],
  },
];

export const SolutionsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Solutions — Pragati AI"
        description="Discover how E-commerce, Real Estate, Education, Healthcare, Hospitality, and Marketing Agencies use Pragati AI for WhatsApp marketing and automation."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="Industry Solutions"
            title="Built for Businesses Across Every Industry"
            description="See how teams use Pragati AI to automate WhatsApp communication and turn conversations into measurable growth."
          />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.id}
                id={sol.id}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-7 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#101B35]">
                    {sol.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">
                    {sol.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#111827]">
                    {sol.useCases.map((u) => (
                      <li key={u} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-5 border-t border-[#E5EAF2]">
                  <Button variant="outline" size="sm" onClick={() => openDemoModal(sol.title)}>
                    Request Industry Demo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default SolutionsPage;

