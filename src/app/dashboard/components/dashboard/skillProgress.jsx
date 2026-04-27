"use client";

const skills = [
  {
    label: "Math Problem Solving",
    value: 80,
    bg: "#F3E8FF",
    iconColor: "#7C3AED",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="3" stroke="#7C3AED" strokeWidth="1.5"/>
        <circle cx="9" cy="8" r="1" fill="#7C3AED"/>
        <circle cx="12" cy="8" r="1" fill="#7C3AED"/>
        <circle cx="15" cy="8" r="1" fill="#7C3AED"/>
        <circle cx="9" cy="12" r="1" fill="#7C3AED"/>
        <circle cx="12" cy="12" r="1" fill="#7C3AED"/>
        <circle cx="15" cy="12" r="1" fill="#7C3AED"/>
      </svg>
    ),
  },
  {
    label: "Science Concepts",
    value: 70,
    bg: "#FFF7ED",
    iconColor: "#EA580C",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M10 2v6l-5 8a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 16l-5-8V2"
          stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="8" y1="14" x2="16" y2="14" stroke="#EA580C" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

const PRIMARY = "#1A9BA1";

export default function SkillsProgress() {
  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E7EB] px-[20px] py-[18px]">
      
      {/* Header */}
      <div className="flex items-center gap-[8px] mb-[20px]">
        <div className="w-[26px] h-[26px] rounded-[6px] bg-[#E6FFFA] flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M3 12h4l3-6 4 12 3-6h4"
              stroke="#1A9BA1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h3 className="text-[15px] font-[600] text-[#0F172A] m-0">
          Skills Progress
        </h3>
      </div>

      {/* Skills */}
      <div className="flex flex-col gap-[20px]">
        {skills.map((s) => (
          <div key={s.label} className="flex items-center gap-[14px]">
            
            {/* Icon Box */}
            <div
              className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center"
              style={{ background: s.bg }}
            >
              {s.icon}
            </div>

            {/* Right */}
            <div className="flex-1">
              <div className="flex justify-between mb-[8px]">
                <span className="text-[15px] text-[#111827]">
                  {s.label}
                </span>

                <span className="text-[14px] font-[600] text-[#1A9BA1]">
                  {s.value}%
                </span>
              </div>

              <div className="h-[8px] bg-[#E5E7EB] rounded-[999px] overflow-hidden">
                <div
                  className="h-full rounded-[999px] bg-[#1A9BA1]"
                  style={{ width: `${s.value}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}