import React from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';

const scheduledCampaigns = [
  {
    title: 'Weekend Offer Broadcast',
    date: 'Fri, 10:00 AM',
    audience: 'VIP Customers',
    status: 'Scheduled',
  },
  {
    title: 'Onboarding Check-in',
    date: 'Sat, 11:30 AM',
    audience: 'New Signups',
    status: 'Queued',
  },
  {
    title: 'Monthly Product Digest',
    date: 'Mon, 09:00 AM',
    audience: 'All Subscribers',
    status: 'Draft',
  },
];

export const SchedulerMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-lg shadow-[#101B35]/5 space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5EAF2] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A]">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#101B35]">
              Campaign Schedule
            </div>
            <div className="text-xs text-[#64748B]">Upcoming broadcasts</div>
          </div>
        </div>
        <span className="text-xs font-semibold text-[#16A34A]">
          Auto-Send Enabled
        </span>
      </div>

      <div className="space-y-2.5">
        {scheduledCampaigns.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-[#FAFBFD] p-3.5"
          >
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#101B35]">
                {item.title}
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-[#16A34A]" />
                  {item.date}
                </span>
                <span>• {item.audience}</span>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                item.status === 'Scheduled'
                  ? 'bg-emerald-50 text-emerald-700'
                  : item.status === 'Queued'
                  ? 'bg-[#F0FDF4] text-[#16A34A]'
                  : 'bg-slate-100 text-[#64748B]'
              }`}
            >
              {item.status === 'Scheduled' && (
                <CheckCircle2 className="h-3 w-3" />
              )}
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
