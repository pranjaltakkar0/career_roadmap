"use client";

const data = [
  { day: "Mon", value: 70 },
  { day: "Tue", value: 80 },
  { day: "Wed", value: 75 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 78 },
  { day: "Sat", value: 30 },
  { day: "Sun", value: 25 },
];

const colors = [
  "#A78BFA",
  "#84CC16",
  "#EC4899",
  "#14B8A6",
  "#F87171",
  "#E5E7EB",
  "#E5E7EB",
];

const CHART_HEIGHT = 120;

export default function MoodAndRecommendation() {
  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E7EB] p-[18px]">
      
      {/* Mood Section */}
      <div className="mb-[14px]">
        
        {/* Header */}
        <div className="flex justify-between">
          <h3 className="text-[14px] font-[600] m-0">
            Mood & Activity Trends
          </h3>

          <span className="text-[11px] text-[#64748B] bg-[#F1F5F9] px-[8px] py-[4px] rounded-[6px]">
            This Week
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-[11px] text-[#94A3B8] mt-[4px]">
          Emotional wellbeing & platform engagement based on your daily check-ins.
        </p>
      </div>

      {/* Chart */}
     {/* Chart */}
{/* Chart */}
{/* Chart */}
{/* Chart */}
<div className="flex items-end justify-between h-[150px] mb-[14px] px-[12px]">
  {data.map((d, i) => {
    return (
      <div key={d.day} className="flex flex-col items-center flex-1">

        {/* Wrapper */}
        <div className="flex flex-col items-center justify-end h-[130px]">

          {/* Teddy Head */}
          <div className="mb-[8px] relative">
            
            {/* Face (white) */}
            <div className="w-[22px] h-[22px] bg-white rounded-full flex items-center justify-center text-[11px] shadow-sm">
              {["😟","🙂","😐","😊","😶","😶","😶"][i]}
            </div>

            {/* Cap */}
            <div
              className="absolute -top-[4px] left-[2px] w-[18px] h-[8px] rounded-full"
              style={{ background: colors[i] }}
            />
          </div>

          {/* Bar (equal height, flat feel) */}
          <div
            className="w-[18px]"
            style={{
              height: `90px`, // ✅ SAME HEIGHT for all
              background: colors[i],
              borderRadius: "6px 6px ", // slight rounding (not capsule)
            }}
          />
        </div>

        {/* Label */}
        <span className="text-[10px] text-[#94A3B8] mt-[6px]">
          {d.day}
        </span>
      </div>
    );
  })}
</div>

      {/* Warning */}
      <div className="p-[10px] bg-[#FFF7ED] border border-[#FED7AA] rounded-[8px] flex gap-[8px] mb-[16px]">
        ⚠️
        <p className="text-[11px] text-[#9A3412] m-0">
          Your mood this week suggests increased stress related to your future.
        </p>
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-[#E5E7EB] my-[16px]" />

      {/* Recommended Section */}

      {/* Pink pill */}
      <div className="text-center mb-[6px]">
        <span className="bg-[#FCE7F3] text-[#EC4899] text-[10px] px-[10px] py-[4px] rounded-[999px] font-[600]">
          Based on mood log
        </span>
      </div>

      {/* Title */}
      <h3 className="text-center text-[14px] font-[700] text-[#EC4899] mb-[12px]">
        Recommended for You
      </h3>

      {/* Avatar + Content */}
      <div className="flex flex-col items-center gap-[8px]">
        <div className="w-[64px] h-[64px] rounded-full bg-[#F3F4F6] border-[2px] border-[#E5E7EB]" />

        <p className="font-[700] m-0">Mukund Tyagi</p>

        <p className="text-[11px] text-[#94A3B8] m-0">
          Student Wellbeing Therapist
        </p>

        {/* Rating */}
        <div className="flex items-center gap-[6px]">
          ⭐ <span className="font-[700]">4.9</span>
          <span className="text-[11px] text-[#94A3B8]">
            (120+ Sessions)
          </span>
        </div>

        {/* Button */}
        <button className="w-full p-[12px] bg-[#EC4899] text-[#fff] rounded-[8px] font-[700] mt-[10px]">
          Book a Therapy Session ⭐
        </button>
      </div>
    </div>
  );
}