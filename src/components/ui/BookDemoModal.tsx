'use client';

import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Calendar, Sparkles, ChevronDown, Check } from 'lucide-react';

export const openDemoModal = (industry?: unknown) => {
  if (typeof window !== 'undefined') {
    const safeIndustry = typeof industry === 'string' ? industry : '';
    window.dispatchEvent(
      new CustomEvent('open-demo-modal', { detail: { industry: safeIndustry } })
    );
  }
};

export const BookDemoModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [volumeOpen, setVolumeOpen] = useState(false);
  const volumeOptions = [
    'Under 10,000 / month',
    '10,000 - 50,000 / month',
    '50,000 - 200,000 / month',
    '200,000+ / month',
  ];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    volume: '10,000 - 50,000 / month',
    notes: '',
  });

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ industry?: string }>;
      const industry = customEvent.detail?.industry || '';
      setSelectedIndustry(industry);
      setFormData((prev) => ({
        ...prev,
        notes: industry ? `Interested in Pragati AI for ${industry}` : '',
      }));
      setSubmitted(false);
      setIsOpen(true);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('open-demo-modal', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-demo-modal', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'Book Demo Modal',
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          industry: selectedIndustry || 'General',
          ...formData,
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
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1226]/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Green Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#25D366] via-[#16A34A] to-[#25D366]" />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0B1226]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1226]">
              Demo Request Received!
            </h3>
            <p className="mt-2 text-sm text-[#475569]">
              Thank you, <span className="font-semibold text-[#0B1226]">{formData.name}</span>. Our
              Pragati AI specialist will reach out on your WhatsApp &amp; email shortly to schedule
              your personalized walkthrough.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#16A34A]"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Live 1-on-1 Walkthrough</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0B1226]">
              Book Your Pragati AI Demo
            </h3>
            {selectedIndustry && (
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#16A34A]">
                <span>Solution:</span>
                <span>{selectedIndustry}</span>
              </div>
            )}
            <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
              See how WhatsApp broadcasts, AI auto-replies, and CRM workflows work for your business.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Rahul Sharma"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rahul@company.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Pvt Ltd"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                  Monthly WhatsApp Volume
                </label>
                <button
                  type="button"
                  onClick={() => setVolumeOpen(!volumeOpen)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm text-[#0B1226] outline-none transition-all cursor-pointer ${
                    volumeOpen
                      ? 'border-[#25D366] bg-white ring-2 ring-[#25D366]/20'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#25D366]/60'
                  }`}
                >
                  <span className="font-medium">{formData.volume}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#16A34A] transition-transform duration-200 ${
                      volumeOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {volumeOpen && (
                  <div className="absolute left-0 right-0 z-20 mt-1.5 overflow-hidden rounded-2xl border border-[#DCFCE7] bg-white p-1.5 shadow-xl">
                    {volumeOptions.map((option) => {
                      const selected = formData.volume === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, volume: option });
                            setVolumeOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F0FDF4] font-semibold text-[#16A34A]'
                              : 'text-[#1E293B] hover:bg-[#F8FAFC] hover:text-[#16A34A]'
                          }`}
                        >
                          <span>{option}</span>
                          {selected && <Check className="h-4 w-4 text-[#16A34A]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                  What would you like to see in the demo?
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Broadcast campaigns, AI Agent replies, CRM integration..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0B1226] outline-none transition-colors focus:border-[#25D366] focus:bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#25D366]/25 transition-all hover:bg-[#16A34A] disabled:opacity-60 cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                <span>{submitting ? 'Submitting...' : 'Schedule My Demo'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
