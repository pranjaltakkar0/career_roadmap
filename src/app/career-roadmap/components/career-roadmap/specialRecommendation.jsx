"use client";

export default function SpecialRecommendation() {
  const avatarUrl =
    "https://images.unsplash.com/photo-1601758173924-1960f9f2c0c2?q=80&w=200";

  return (
    <div className="rounded-[12px] p-[24px] border border-[#EBEBEB] bg-[linear-gradient(146.7deg,_#D1FFC2_-50%,_#FFFFFF_30%,_#FFFFFF_80%,_#D1FFC2_120%)]">
      

      <div className="flex items-center justify-center gap-[8px] mb-[20px]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#10B981" strokeWidth="1.8" />
          <path d="M12 6v6l4 2" stroke="#10B981" strokeWidth="1.8" />
        </svg>

        <h3 className="text-[18px] font-[700] text-[#10B981] m-0">
          Special Recommendation
        </h3>
      </div>

   
      <div className="text-center mb-[20px]">
        <p className="text-[18px] font-[600] text-[#1A1A1A] mb-[6px]">
          Need Help Planning?
        </p>

        <p className="text-[14px] text-[#475569] leading-[20px]">
          Discuss your current progress and board preparation strategy.
        </p>
      </div>


      <div className="bg-[#FFFFFF] border border-[#EBEBEB] rounded-[10px] p-[20px] text-center mb-[20px]">
        
    
        <div className="w-[80px] h-[80px] rounded-full overflow-hidden mx-auto mb-[12px] border-[4px] border-[#FFFFFF] shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
          <img
            src={avatarUrl}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <p className="text-[16px] font-[600] mb-[4px] text-[#1A1A1A]">
          Mukund Tyagi
        </p>

        <p className="text-[13px] text-[#475569] mb-[10px]">
          (Academic Planner & Counsellor)
        </p>

        {/* Rating */}
        <div className="flex justify-center items-center gap-[6px]">
          <span className="text-[13px] text-[#71828A]">Rating</span>

          {[1, 2, 3, 4].map((i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#F59E0B"
            >
              <polygon points="12 2 15 9 22 9 17 14 19 22 12 18 5 22 7 14 2 9 9 9" />
            </svg>
          ))}

          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F59E0B"
          >
            <polygon points="12 2 15 9 22 9 17 14 19 22 12 18 5 22 7 14 2 9 9 9" />
          </svg>

          <span className="text-[13px] text-[#F59E0B] font-[600]">
            4.2
          </span>
        </div>
      </div>

 
      <button className="w-full p-[12px] bg-[#10B981] text-[#FFFFFF] rounded-[8px] text-[14px] font-[600] cursor-pointer shadow-[0px_4px_12px_rgba(16,185,129,0.25)] flex justify-center items-center gap-[6px]">
        Book a Session
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}