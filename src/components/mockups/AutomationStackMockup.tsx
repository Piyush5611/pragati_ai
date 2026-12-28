'use client';

import React, { useEffect, useState } from 'react';

const automationSteps = [
  {
    num: '01',
    title: 'Welcome Greeting',
    sub: 'Instant hello to new customers',
    badge: 'Auto-Sent',
  },
  {
    num: '02',
    title: 'Order & Payment Update',
    sub: 'Instant WhatsApp confirmation',
    badge: 'Live',
  },
  {
    num: '03',
    title: 'Scheduled Follow-up',
    sub: 'Smart reminder after 24 hours',
    badge: 'After 24h',
  },
  {
    num: '04',
    title: 'Feedback & Review',
    sub: 'Collect ratings automatically',
    badge: 'Auto-Flow',
  },
];

export const AutomationStackMockup: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % automationSteps.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-80 shrink-0 flex flex-col items-center justify-center">
      {automationSteps.map((step, idx) => {
        const isActive = idx === activeIdx;
        return (
          <div
            key={step.num}
            className={`transition-all duration-500 ease-out rounded-2xl border flex items-center justify-between ${
              isActive
                ? 'z-20 w-[94%] scale-[1.03] bg-white p-3.5 shadow-lg border-[#25D366] my-1'
                : 'z-0 w-[80%] scale-95 bg-white/80 p-2.5 shadow-xs border-white opacity-75 -my-1.5'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#25D366] text-white'
                    : 'bg-[#DCFCE7] text-[#16A34A]'
                }`}
              >
                ✓
              </span>
              <div className="min-w-0">
                <div
                  className={`truncate font-bold ${
                    isActive ? 'text-xs text-[#0B1226]' : 'text-[11px] text-[#475569]'
                  }`}
                >
                  {step.num}. {step.title}
                </div>
                {isActive && (
                  <div className="text-[10px] text-[#64748B] truncate mt-0.5">{step.sub}</div>
                )}
              </div>
            </div>
            <span
              className={`shrink-0 rounded-md px-2 py-0.5 text-[9px] font-bold ${
                isActive
                  ? 'bg-[#DCFCE7] text-[#15803D]'
                  : 'bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              {step.badge}
            </span>
          </div>
        );
      })}
    </div>
  );
};
