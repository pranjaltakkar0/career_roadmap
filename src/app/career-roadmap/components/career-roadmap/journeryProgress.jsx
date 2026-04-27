"use client";

export default function JourneyProgress() {
  const percentage = 35;

  const radius = 48;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;

  const circumference = 2 * Math.PI * normalizedRadius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-[#FFFFFF] rounded-[16px] border border-[#E5E7EB] p-[20px] w-full">
      
     
      <div className="flex items-center gap-[8px] mb-[16px]">
        
     
        <div className="w-[28px] h-[28px] rounded-full bg-[#FEF3C7] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="12" cy="12" r="1.5" fill="#F59E0B" />
          </svg>
        </div>

        <h3 className="text-[14px] font-[600] text-[#111827] m-0">
          Journey Progress
        </h3>
      </div>

    
      <div className="flex justify-center">
        <div className="relative w-[120px] h-[120px]">
          <svg
            height="120"
            width="120"
            viewBox="0 0 120 120"
            className="rotate-[-90deg]"
          >
        
            <circle
              cx="60"
              cy="60"
              r={normalizedRadius}
              stroke="#F1F5F9"
              strokeWidth={stroke}
              fill="none"
            />

       
            <circle
              cx="60"
              cy="60"
              r={normalizedRadius}
              stroke="#F59E0B"
              strokeWidth={stroke}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 0.6s ease" }}
            />
          </svg>

 
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[22px] font-[700] text-[#F59E0B] leading-[1]">
              {percentage}%
            </span>

            <span className="text-[12px] text-[#9CA3AF] mt-[2px]">
              Completed
            </span>
          </div>
        </div>
      </div>

   
      <div className="grid grid-cols-2 mt-[20px] border-t border-[#F1F5F9] pt-[16px]">
        
     
        <div className="text-center">
          <p className="text-[18px] font-[700] text-[#111827] m-0">3</p>
          <p className="text-[12px] text-[#9CA3AF] mt-[4px]">
            Tasks Done
          </p>
        </div>

       
        <div className="text-center border-l border-[#F1F5F9]">
          <p className="text-[18px] font-[700] text-[#111827] m-0">1</p>
          <p className="text-[12px] text-[#9CA3AF] mt-[4px]">
            Milestones
          </p>
        </div>
      </div>
    </div>
  );
}