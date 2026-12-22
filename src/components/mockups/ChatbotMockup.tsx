import React from 'react';
import { Bot, UserCheck, Sparkles } from 'lucide-react';

export const ChatbotMockup: React.FC = () => {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white shadow-lg shadow-[#101B35]/5 overflow-hidden">
      {/* Chat Header */}
      <div className="flex items-center justify-between bg-[#101B35] px-5 py-3.5 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16A34A]">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold">Pragati AI Assistant</div>
            <div className="text-[11px] text-slate-300 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Automated Support Active
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium">
          <Sparkles className="h-3 w-3" />
          24/7 AI
        </span>
      </div>

      {/* Chat Messages */}
      <div className="bg-[#F0FDF4]/60 p-5 space-y-3 text-xs">
        <div className="max-w-[82%] rounded-2xl rounded-tl-none border border-[#E5EAF2] bg-white p-3.5 text-[#111827] shadow-2xs">
          Hi! What are your business hours and do you support team onboarding?
        </div>

        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none bg-[#16A34A] p-3.5 text-white shadow-xs">
          <div className="text-[10px] font-semibold text-blue-100 mb-1">
            AI FAQ Response
          </div>
          Our platform is available 24/7, and our onboarding specialists are
          available Monday to Saturday. Would you like me to connect you with a
          team member?
        </div>

        <div className="max-w-[75%] rounded-2xl rounded-tl-none border border-[#E5EAF2] bg-white p-3.5 text-[#111827] shadow-2xs">
          Yes, please connect me with someone for a quick walkthrough.
        </div>

        {/* Human Handoff Banner */}
        <div className="flex items-center justify-between rounded-xl border border-[#16A34A]/20 bg-white px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-[#101B35] font-medium">
            <UserCheck className="h-4 w-4 text-[#16A34A]" />
            <span>Seamless Human Handoff</span>
          </div>
          <span className="text-[11px] font-semibold text-[#16A34A]">
            Assigned to Agent
          </span>
        </div>
      </div>
    </div>
  );
};
