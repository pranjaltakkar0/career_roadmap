"use client";
import { useState } from "react";

export default function DashboardUI() {
  const [input, setInput] = useState("");

  return (
    <div className="grid gap-[20px]">

      {/* TODAY SECTION */}
      <div className="grid grid-cols-[7fr_3fr] gap-[20px]">

        {/* LEFT */}
        <div className="bg-[#FFFFFF] rounded-[8px] border border-[#EAEAEA] p-[24px] flex flex-col gap-[16px]">
          
          {/* Header */}
          <div className="flex items-center gap-[8px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#EC4899" strokeWidth="1.5" />
              <path
                d="M10 8l4 4-4 4"
                stroke="#EC4899"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-[16px] font-[600]">
              Today's Focus!
            </span>
          </div>

          {/* Inner Box */}
          <div className="border border-[#EAEAEA] rounded-[8px] p-[20px] flex flex-col gap-[16px]">
            
            <div className="text-[18px] font-[600]">
              Study Motion and Energy Concepts
            </div>

            {/* Task 1 */}
            <div className="flex gap-[8px] items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#229E91" strokeWidth="1.5" />
                <path
                  d="M10 8l4 4-4 4"
                  stroke="#229E91"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span>Understand speed, velocity, and acceleration</span>
            </div>

            <div className="border-t border-dashed border-[#EAEAEA]" />

            {/* Task 2 */}
            <div className="flex gap-[8px] items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="7" stroke="#999999" strokeWidth="1.5" />
                <path d="M12 8v4l2 2" stroke="#999999" strokeWidth="1.5" />
              </svg>

              <span>Solve 5–10 basic numerical problems</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative rounded-[8px] border border-[#EBEBEB] p-[20px] flex justify-center items-center text-center overflow-hidden bg-[linear-gradient(135.83deg,#E9FFC2_-10.61%,#FFFFFF_28.22%,#FFFFFF_65.78%,#F4FFE0_100.32%)]">
          
          {/* Left leaf */}
          <svg
            className="absolute bottom-[-10px] left-[-10px] opacity-[0.7]"
            width="120"
            height="100"
            viewBox="0 0 120 100"
          >
            <path d="M0 80C20 40 60 40 80 80C60 100 20 100 0 80Z" fill="#EEF7DD" />
            <path d="M20 85C35 60 65 60 80 85" stroke="#E5F3D2" strokeWidth="2" fill="none" />
          </svg>

          {/* Right leaf */}
          <svg
            className="absolute bottom-[-10px] right-[-10px] opacity-[0.7] scale-x-[-1]"
            width="120"
            height="100"
            viewBox="0 0 120 100"
          >
            <path d="M0 80C20 40 60 40 80 80C60 100 20 100 0 80Z" fill="#EEF7DD" />
            <path d="M20 85C35 60 65 60 80 85" stroke="#E5F3D2" strokeWidth="2" fill="none" />
          </svg>

          {/* Content */}
          <div className="flex flex-col items-center gap-[14px] max-w-[260px]">
            
            <div className="w-[56px] h-[56px]">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="34" r="16" fill="#F3F4F6" stroke="#E5E7EB" />
                <path d="M20 20c6-10 18-10 24 0" fill="#84CC16" />
                <circle cx="26" cy="34" r="2" fill="#333" />
                <circle cx="38" cy="34" r="2" fill="#333" />
                <path d="M28 40c2 2 6 2 8 0" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            <div className="text-[18px] font-[600] text-[#70AD40]">
              You Are Calm Today
            </div>

            <div className="text-[11px] text-[#475569] leading-[1.4]">
              Staying calm helps you think clearly and make better decisions.
              Take a deep breath and continue your day with a peaceful mind.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}