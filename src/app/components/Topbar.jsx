"use client";

export default function Topbar() {
  return (
    <header className="fixed top-0 left-[260px] right-0 h-[72px] bg-[#FFFFFF] border-b border-[#E5E7EB] z-[40] flex items-center justify-between px-[24px]">
      
      {/* Search */}
      <div className="flex-1 max-w-[420px]">
        <div className="flex items-center gap-[8px] bg-[#F9FAFB] border border-[#E5E7EB] rounded-[10px] px-[12px] py-[8px] h-[40px]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="text"
            placeholder="Search internships, certifications, consultants..."
            className="border-none outline-none bg-transparent text-[13px] text-[#111827] w-full"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-[12px]">
        
        {/* Notification */}
        <button className="relative w-[36px] h-[36px] rounded-[8px] border-none bg-transparent flex items-center justify-center cursor-pointer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>

          <span className="absolute top-[6px] right-[6px] w-[6px] h-[6px] bg-[#EF4444] rounded-full border-[2px] border-[#fff]" />
        </button>

        {/* Message */}
        <button className="w-[36px] h-[36px] rounded-[8px] border-none bg-transparent flex items-center justify-center cursor-pointer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>

       
        <button className="bg-[#111827] text-[#FFFFFF] text-[13px] font-[600] px-[14px] py-[8px] rounded-[8px] cursor-pointer">
          Upgrade Plan
        </button>
      </div>
    </header>
  );
}