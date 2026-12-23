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

const solutions = [
  {
    id: 'ecommerce',
    title: 'E-commerce & D2C',
    icon: ShoppingBag,
    desc: 'Engage shoppers with timely order notifications, product launch broadcasts, and automated support.',
    useCases: [
      'Order confirmation and shipping updates',
      'New collection and seasonal offer campaigns',
      'Automated FAQ responses for sizing and returns',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    icon: Building2,
    desc: 'Capture property inquiries, share project brochures, and schedule site visits automatically.',
    useCases: [
      'Instant AI responses to property inquiries',
      'Automated follow-ups after brochure downloads',
      'Site visit scheduling and reminders',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    desc: 'Simplify admissions communication, course inquiries, and student reminders on WhatsApp.',
    useCases: [
      'Admissions inquiry handling with AI chatbot',
      'Application deadline and fee reminders',
      'Segmented broadcasts for prospective students',
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: HeartPulse,
    desc: 'Keep patients informed with appointment confirmations, clinic updates, and support.',
    useCases: [
      'Appointment booking and reminder messages',
      'Clinic hours and department FAQ automation',
      'Post-visit follow-up communication',
    ],
  },
  {
    id: 'restaurants',
    title: 'Restaurants & Cafes',
    icon: UtensilsCrossed,
    desc: 'Drive repeat orders, automate table reservations, and share daily specials directly on WhatsApp.',
    useCases: [
      'Instant table booking and reservation confirmations',
      'Digital menu sharing and direct WhatsApp ordering',
      'Weekend offers, loyalty rewards & feedback broadcasts',
    ],
  },
  {
    id: 'automobile',
    title: 'Automobile & Dealerships',
    icon: Car,
    desc: 'Convert showroom leads faster with automated test-drive bookings, service reminders, and brochures.',
    useCases: [
      'Instant AI replies for vehicle pricing and EMI inquiries',
      'Automated test-drive scheduling and showroom reminders',
      'Periodic servicing, insurance renewal & spare-part alerts',
    ],
  },
  {
    id: 'hospitality',
    title: 'Travel & Hospitality',
    icon: Plane,
    desc: 'Deliver seamless guest communication from booking confirmation to check-in assistance.',
    useCases: [
      'Booking confirmations and itinerary updates',
      '24/7 AI guest concierge for common requests',
      'Seasonal travel package broadcasts',
    ],
  },
  {
    id: 'agencies',
    title: 'Marketing Agencies',
    icon: Briefcase,
    desc: 'Plan, execute, and measure structured WhatsApp marketing campaigns for client businesses.',
    useCases: [
      'Campaign scheduling and audience segmentation',
      'Automated lead nurturing workflows',
      'Clear engagement and delivery reporting',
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
                  <Button variant="outline" size="sm" to="/contact">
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

