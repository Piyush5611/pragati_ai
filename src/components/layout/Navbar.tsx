'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Menu,
  X,
  Send,
  Bot,
  Workflow,
  Users,
  BarChart3,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Briefcase,
  BookOpen,
  HelpCircle,
  Info,
  Home,
  UtensilsCrossed,
  Car,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { BookDemoModal, openDemoModal } from '../ui/BookDemoModal';
import { Button } from '../ui/Button';

interface DropdownItem {
  label: string;
  description: string;
  to: string;
  icon: React.ReactNode;
}

const platformItems: DropdownItem[] = [
  {
    label: 'WhatsApp Campaigns',
    description: 'Broadcast targeted messages at scale',
    to: '/features#campaigns',
    icon: <Send className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'AI Chatbot',
    description: 'Instant, automated customer replies',
    to: '/features#chatbot',
    icon: <Bot className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Automated Follow-ups',
    description: 'No-code drip & trigger workflows',
    to: '/features#automation',
    icon: <Workflow className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Contact Management',
    description: 'Organize, segment, and label leads',
    to: '/features#contacts',
    icon: <Users className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Campaign Analytics',
    description: 'Track delivery, reads, and replies',
    to: '/features#analytics',
    icon: <BarChart3 className="h-4 w-4 text-[#1769FF]" />,
  },
];

const solutionItems: DropdownItem[] = [
  {
    label: 'E-commerce & D2C',
    description: 'Order updates, cart recovery & promos',
    to: '/solutions#ecommerce',
    icon: <ShoppingBag className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Real Estate',
    description: 'Property alerts & site visit bookings',
    to: '/solutions#real-estate',
    icon: <Building2 className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Education',
    description: 'Admissions, reminders & student support',
    to: '/solutions#education',
    icon: <GraduationCap className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Healthcare',
    description: 'Appointment reminders & patient care',
    to: '/solutions#healthcare',
    icon: <HeartPulse className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Marketing Agencies',
    description: 'Manage client WhatsApp campaigns',
    to: '/solutions#agencies',
    icon: <Briefcase className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Restaurants & Cafes',
    description: 'Table bookings, menus & order updates',
    to: '/solutions#restaurants',
    icon: <UtensilsCrossed className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Automobile',
    description: 'Test drives, service reminders & leads',
    to: '/solutions#automobile',
    icon: <Car className="h-4 w-4 text-[#1769FF]" />,
  },
];

const resourceItems: DropdownItem[] = [
  {
    label: 'About Us',
    description: 'Our mission and approach to communication',
    to: '/about',
    icon: <Info className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'FAQs',
    description: 'Answers to common platform questions',
    to: '/#faq',
    icon: <HelpCircle className="h-4 w-4 text-[#1769FF]" />,
  },
  {
    label: 'Contact Support',
    description: 'Get in touch with our team',
    to: '/contact',
    icon: <BookOpen className="h-4 w-4 text-[#1769FF]" />,
  },
];

export const Navbar: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.05);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const renderDropdown = (name: string, items: DropdownItem[]) => {
    const isOpen = openDropdown === name;
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpenDropdown(name)}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <button
          type="button"
          onClick={() => setOpenDropdown(isOpen ? null : name)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#111827] hover:text-[#1769FF] transition-colors cursor-pointer"
        >
          {name}
          <ChevronDown
            className={`h-4 w-4 text-[#64748B] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#1769FF]' : ''
              }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full pt-2 w-80 z-50">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-2 shadow-xl shadow-[#101B35]/8">
              {items.map((item) => (
                <Link
                  key={item.label}
                  href={item.to}
                  className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F8FF] group"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FF] group-hover:bg-white border border-[#E5EAF2]/60">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#101B35] group-hover:text-[#1769FF]">
                      {item.label}
                    </div>
                    <div className="text-xs text-[#64748B] leading-snug">
                      {item.description}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const isHome = pathname === '/';

  return (
    <>
      <header
        ref={navRef}
        className={`${isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
          } z-50 w-full transition-all duration-200 ${scrolled
            ? 'bg-[#ffffffb5] backdrop-blur-md border-b border-[#E5EAF2] shadow-xs'
            : isHome
              ? 'bg-transparent border-b border-transparent'
              : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
          }`}
      >
        <div className="relative mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Pragati AI Home">
            <Logo />
          </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-1 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
              aria-label="Main navigation"
            >
              {renderDropdown('Platform', platformItems)}
              {renderDropdown('Solutions', solutionItems)}
              <Link
                href="/pricing"
                className="px-3 py-2 text-sm font-medium text-[#111827] hover:text-[#1769FF] transition-colors"
              >
                Pricing
              </Link>
              {renderDropdown('Resources', resourceItems)}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className="px-3 py-2 text-sm font-semibold text-[#101B35] hover:text-[#1769FF] transition-colors"
              >
                Login
              </Link>
              <Button variant="outline" size="sm" onClick={openDemoModal}>
                Book a Demo
              </Button>
              <Button variant="primary" size="sm" to="/contact">
                Get Started
              </Button>
            </div>

            {/* Mobile & Tablet Right Actions: Get a Demo + Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <Button variant="primary" size="sm" onClick={openDemoModal}>
                Get a Demo
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center rounded-xl border border-[#E5EAF2] p-2 text-[#101B35] hover:bg-[#F0FDF4] cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5EAF2] bg-white px-4 py-5 shadow-lg max-h-[82vh] overflow-y-auto">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] px-2 mb-1.5">
                  Platform
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {platformItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.to}
                      className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-[#101B35] hover:bg-[#F5F8FF]"
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] px-2 mb-1.5">
                  Solutions
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {solutionItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.to}
                      className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-[#101B35] hover:bg-[#F5F8FF]"
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E5EAF2] pt-3 space-y-1">
                <Link
                  href="/pricing"
                  className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
                >
                  Pricing
                </Link>
                <Link
                  href="/about"
                  className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
                >
                  Contact Us
                </Link>
              </div>

              <div className="border-t border-[#E5EAF2] pt-4 flex flex-col gap-2.5">
                <Button
                  variant="outline"
                  onClick={() => {
                    setMobileOpen(false);
                    openDemoModal();
                  }}
                  className="w-full"
                >
                  Book a Demo
                </Button>
                <Button variant="primary" to="/contact" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>

            <div className="border-t border-[#E5EAF2] pt-3 space-y-1">
              <Link
                href="/pricing"
                className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
              >
                Pricing
              </Link>
              <Link
                href="/about"
                className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#101B35] hover:bg-[#F5F8FF]"
              >
                Contact Us
              </Link>
            </div>

            <div className="border-t border-[#E5EAF2] pt-4 flex flex-col gap-2.5">
              <Button
                variant="outline"
                onClick={() => {
                  setMobileOpen(false);
                  openDemoModal();
                }}
                className="w-full"
              >
                Book a Demo
              </Button>
              <Button variant="primary" to="/contact" className="w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>
      {/* Mobile & Tablet Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-[#E5EAF2] bg-white/95 backdrop-blur-md px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {[
            { label: 'Home', href: '/', icon: Home },
            { label: 'Features', href: '/features', icon: Send },
            { label: 'Solutions', href: '/solutions', icon: Briefcase },
            { label: 'Pricing', href: '/pricing', icon: BarChart3 },
            { label: 'Contact', href: '/contact', icon: HelpCircle },
          ].map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${active ? 'text-[#16A34A] bg-[#F0FDF4]' : 'text-[#64748B] hover:text-[#16A34A]'
                  }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      <BookDemoModal />
    </>
  );
};
