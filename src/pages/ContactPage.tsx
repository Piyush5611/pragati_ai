'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, work email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Contact Us — Pragati AI"
        description="Get in touch with Pragati AI to book a demo, ask questions, or discuss your WhatsApp marketing and automation needs."
      />

      <section className="bg-[#F0FDF4] py-16 lg:py-20 border-b border-[#E5EAF2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader
            eyebrow="Contact Us"
            title="Let’s Talk About Your WhatsApp Communication"
            description="Book a demo or reach out to our team with your questions."
          />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Info Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#101B35]">
              Connect With Pragati AI
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Share your requirements and our team will help you explore how
              Pragati AI fits your business workflows.
            </p>
            <div className="space-y-4 pt-2">
              {[
                {
                  icon: Mail,
                  label: 'Email (Placeholder)',
                  value: 'hello@pragatiai.example.com',
                },
                {
                  icon: Phone,
                  label: 'Phone (Placeholder)',
                  value: '+1 (555) 000-0000',
                },
                {
                  icon: MapPin,
                  label: 'Office (Placeholder)',
                  value: 'Business Address Placeholder',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#FAFBFD] p-4"
                  >
                    <Icon className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#64748B]">
                        {item.label}
                      </div>
                      <div className="text-sm font-semibold text-[#101B35]">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="font-display text-xl font-bold text-[#101B35]">
                    Form Validated (Frontend Preview)
                  </h3>
                  <p className="text-sm text-[#64748B] max-w-md mx-auto">
                    Thank you, {form.name}. This is a frontend-only marketing
                    website, so no data was transmitted to a server.
                  </p>
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          email: '',
                          company: '',
                          phone: '',
                          message: '',
                        });
                      }}
                    >
                      Reset Form
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#101B35] mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#101B35] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#101B35] mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        placeholder="Your company"
                        className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#101B35] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+1 555 000 0000"
                        className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#101B35] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your WhatsApp marketing or automation goals..."
                      className="w-full rounded-xl border border-[#E5EAF2] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;

