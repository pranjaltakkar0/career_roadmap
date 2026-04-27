"use client";

const exercises = [
  {
    id: 1,
    title: "Breathing Exercises",
    desc: "Calm and relax",
    duration: "5 min",
    time: "3–5 minutes",
    bg: "linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 100%)",
    accent: "#3B82F6",
    iconBg: "#DBEAFE",
    icon: "🫁",
  },
  {
    id: 2,
    title: "Focus Exercises",
    desc: "Boost concentration",
    duration: "10 min",
    time: "5–10 minutes",
    bg: "linear-gradient(180deg, #FEF3C7 0%, #FFFBEB 100%)",
    accent: "#F59E0B",
    iconBg: "#FEF3C7",
    icon: "🎯",
  },
  {
    id: 3,
    title: "Muscle Relaxation",
    desc: "Release body tension",
    duration: "20 min",
    time: "25–30 minutes",
    bg: "linear-gradient(180deg, #E9D5FF 0%, #F5F3FF 100%)",
    accent: "#8B5CF6",
    iconBg: "#E9D5FF",
    icon: "💪",
  },
  {
    id: 4,
    title: "Study Focus Reset",
    desc: "Sharpen your mind",
    duration: "15 min",
    time: "3 minutes",
    bg: "linear-gradient(180deg, #FCE7F3 0%, #FFF1F2 100%)",
    accent: "#EC4899",
    iconBg: "#FBCFE8",
    icon: "🧠",
  },
];

export default function MindGym() {
  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E7EB] p-[18px] mt-[-116px]">
      
      {/* Header */}
      <div className="mb-[14px]">
        <div className="flex justify-between items-center">
          
          {/* Left */}
          <div className="flex items-center gap-[8px]">
            <div className="w-[26px] h-[26px] rounded-[6px] bg-[#FEF3C7] flex items-center justify-center">
              🧘
            </div>

            <h3 className="text-[14px] font-[600] text-[#0F172A] m-0">
              Mind Gym
            </h3>
          </div>

          <span className="text-[11px] text-[#64748B]">
            Exercises & Techniques
          </span>
        </div>

        <p className="text-[11px] text-[#94A3B8] mt-[4px]">
          Suggests mindfulness and focus activities to keep your mind sharp and calm.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-[14px]">
        {exercises.map((ex) => (
          <div
            key={ex.id}
            className="rounded-[14px] p-[14px] flex flex-col gap-[12px]"
            style={{ background: ex.bg }}
          >
            
            {/* Top */}
            <div className="flex justify-between items-center">
              
              <div className="flex items-center gap-[10px]">
                <div
                  className="w-[36px] h-[36px] rounded-[8px] flex items-center justify-center"
                  style={{ background: ex.iconBg }}
                >
                  {ex.icon}
                </div>

                <div>
                  <p className="text-[13px] font-[700] text-[#0F172A] m-0">
                    {ex.title}
                  </p>
                  <p className="text-[11px] text-[#64748B] m-0">
                    {ex.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom */}
            <div className="bg-[rgba(255,255,255,0.6)] rounded-[10px] px-[10px] py-[8px] flex justify-between items-center">
              
              <div className="flex items-center gap-[6px] text-[11px] text-[#64748B]">
                ⏱ {ex.time}
              </div>

              <button
                className="text-[11px] font-[600] text-[#FFFFFF] rounded-[999px] px-[14px] py-[6px] cursor-pointer"
                style={{ background: ex.accent }}
              >
                Start →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}