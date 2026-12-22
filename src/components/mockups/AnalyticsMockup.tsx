'use client';

import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const sampleChartData = [
  { day: 'Mon', delivered: 820, read: 610, replies: 190 },
  { day: 'Tue', delivered: 940, read: 720, replies: 245 },
  { day: 'Wed', delivered: 890, read: 680, replies: 220 },
  { day: 'Thu', delivered: 1120, read: 890, replies: 310 },
  { day: 'Fri', delivered: 1280, read: 980, replies: 365 },
  { day: 'Sat', delivered: 1050, read: 810, replies: 280 },
];

export const AnalyticsMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5 sm:p-6 shadow-lg shadow-[#101B35]/5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5EAF2] pb-4">
        <div>
          <h3 className="text-sm font-bold text-[#101B35]">
            Campaign Performance & Engagement
          </h3>
          <p className="text-xs text-[#64748B]">
            Illustrative sample dashboard data
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-[#E5EAF2] bg-[#F0FDF4] px-3 py-1 text-[11px] font-semibold text-[#16A34A]">
          Sample Metrics
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Delivery Rate', value: '98.2%', sub: 'Illustrative' },
          { label: 'Read Rate', value: '76.4%', sub: 'Illustrative' },
          { label: 'Response Rate', value: '28.5%', sub: 'Illustrative' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#E5EAF2] bg-[#FAFBFD] p-3.5"
          >
            <div className="text-[11px] text-[#64748B]">{kpi.label}</div>
            <div className="mt-1 text-lg sm:text-xl font-bold text-[#101B35]">
              {kpi.value}
            </div>
            <div className="text-[10px] text-[#16A34A] font-medium">
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Recharts Area Chart */}
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={sampleChartData}
            margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorDelivered" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16A34A" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF2" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E5EAF2',
                fontSize: '12px',
              }}
            />
            <Area
              type="monotone"
              dataKey="delivered"
              name="Delivered"
              stroke="#16A34A"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorDelivered)"
            />
            <Area
              type="monotone"
              dataKey="read"
              name="Read"
              stroke="#101B35"
              strokeWidth={2}
              fillOpacity={0}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
