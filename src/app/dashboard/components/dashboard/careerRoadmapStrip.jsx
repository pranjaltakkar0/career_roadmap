"use client";
import Link from "next/link";

const steps = [
  { label: "Build Basics", done: true },
  { label: "Strengthen Concepts", done: false },
  { label: "Score in Boards", done: false },
  { label: "PCM Stream Selection", done: false },
];

export default function CareerRoadmapStrip() {
  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] p-[20px]">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-[20px]">
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6h16M4 12h10M4 18h6"
              stroke="#1A9BA1"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <h3 className="text-[16px] font-[600] m-0">
            Career Roadmap
          </h3>
        </div>

        <Link
          href="/career-roadmap"
          className="text-[12px] text-[#1A9BA1] font-[500] no-underline"
        >
          View Full Roadmap →
        </Link>
      </div>

      {/* Stepper */}
      <div className="relative pt-[10px]">
        
        {/* Base line */}
        <div className="absolute top-[21px] left-0 right-0 h-[2px] bg-[#E2E8F0] z-[1]" />

        {/* Progress line */}
        <div className="absolute top-[21px] left-0 h-[2px] w-[33%] bg-[#1A9BA1] z-[2]" />

        {/* Steps */}
        <div className="flex justify-between relative z-[3]">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center w-[100px]">
              
              {/* Circle */}
              <div
                className={`w-[22px] h-[22px] rounded-full flex items-center justify-center ${
                  step.done
                    ? "bg-[#1A9BA1]"
                    : "bg-[#FFFFFF] border-[1.5px] border-[#CBD5E1]"
                }`}
              >
                {step.done ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 018 0v3" />
                  </svg>
                )}
              </div>

              {/* Label */}
              <span
                className={`mt-[6px] text-[11px] text-center ${
                  step.done ? "text-[#1A9BA1]" : "text-[#94A3B8]"
                }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Milestone */}
      <div className="mt-[16px] bg-[#ECFDF5] rounded-[8px] px-[14px] py-[10px] flex justify-between items-center">
        
        <div className="flex items-center gap-[8px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#10B981" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="5" stroke="#10B981" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="2" fill="#10B981" />
          </svg>

          <span className="text-[12px] font-[500] text-[#059669]">
            Next Milestone: Strengthen Concepts
          </span>
        </div>

        <span className="text-[12px] font-[600] text-[#059669]">
          80%
        </span>
      </div>
    </div>
  );
}