'use client';

import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Clock,
  CheckCircle2,
  Send,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { openDemoModal } from '../components/ui/BookDemoModal';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'Contact Page',
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          ...form,
        }),
      });
    } catch {
      // Keep UX smooth even if offline
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us — Pragati AI"
        description="Get in touch with Pragati AI to book a demo, ask questions, or discuss your WhatsApp marketing and automation needs."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4] via-white to-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16A34A]">
            <Sparkles className="h-3.5 w-3.5" />
            Get In Touch
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1226]">
            Let’s Scale Your{' '}
            <span className="text-[#16A34A]">WhatsApp Growth</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#475569] leading-relaxed">
            Have questions about Official WhatsApp Business API, pricing, or custom AI workflows?
            Send us a message or book a 1-on-1 live demo.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B1226]">
                      WhatsApp &amp; Sales Support
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                      Fastest response for onboarding, Blue Tick verification, and plan upgrades.
                    </p>
                    <a
                      href="https://wa.me/918601467210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#16A34A] hover:underline"
                    >
                      +91 86014 67210
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B1226]">
                      Email Us
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                      support@kalaakchar.in
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B1226]">
                      Response Time
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                      Our team typically replies within 2 business hours (Mon–Sat, 10 AM – 7 PM IST).
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] to-white p-6">
                <h3 className="font-display text-base font-extrabold text-[#0B1226]">
                  Prefer a Live Walkthrough?
                </h3>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                  See Pragati AI’s broadcast builder, AI Agent, and CRM sync live in 15 minutes.
                </p>
                <button
                  type="button"
                  onClick={openDemoModal}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#16A34A] transition-colors cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book a Demo</span>
                </button>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1226]">
                      Message Sent!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
                      Thanks for reaching out, <span className="font-semibold text-[#0B1226]">{form.name}</span>.
                      Our Pragati AI team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', phone: '', company: '', message: '' });
                      }}
                      className="mt-6 inline-flex items-center justify-center rounded-full border border-[#CBD5E1] px-6 py-2.5 text-xs font-bold text-[#0B1226] hover:border-[#25D366] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1226]">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                      Fill out the form below and we’ll connect with you on WhatsApp or email.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Rahul Sharma"
                            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                            WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="rahul@company.com"
                            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                            Company Name
                          </label>
                          <input
                            type="text"
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                            placeholder="Acme Pvt Ltd"
                            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                          How can we help? *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about your WhatsApp marketing, AI automation, or integration requirements..."
                          className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#25D366]/25 transition-all hover:bg-[#16A34A] disabled:opacity-60 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
