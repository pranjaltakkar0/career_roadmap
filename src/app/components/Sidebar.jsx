"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";



const iconStyle = {
  width: 18,
  height: 18,
};

const dashboardIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="3" width="7" height="7" rx="2" />
    <rect x="14" y="3" width="7" height="7" rx="2" />
    <rect x="3" y="14" width="7" height="7" rx="2" />
    <rect x="14" y="14" width="7" height="7" rx="2" />
  </svg>
);

const roadmapIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 6h16M4 12h10M4 18h16" />
  </svg>
);

const sessionIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
  </svg>
);

const wellnessIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 21s-7-5-7-11a7 7 0 0 1 14 0c0 6-7 11-7 11z" />
  </svg>
);

const consultantIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="9" cy="7" r="4" />
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
  </svg>
);

const aiIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const subIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="2" y="5" width="20" height="14" rx="2" />
  </svg>
);

const walletIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 7h20v10H2z" />
  </svg>
);

const settingsIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const logoutIcon = (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M9 21H5V3h4" />
    <path d="M16 17l5-5-5-5" />
  </svg>
);



const navItems = [
  { label: "Dashboard", href: "/", icon: dashboardIcon },
  { label: "Career Roadmap", href: "/career-roadmap", icon: roadmapIcon },
  { label: "Session", href: "/sessions", icon: sessionIcon },
  { label: "Mental Wellness", href: "/mental-wellness", icon: wellnessIcon },
  { label: "Consultant Marketplace", href: "/consultant-marketplace", icon: consultantIcon },
  { label: "ConsulTOpen AI", href: "/ai", icon: aiIcon },
];

const bottomNavItems = [
  { label: "Subscription", href: "/subscription", icon: subIcon },
  { label: "Wallet & Payments", href: "/wallet", icon: walletIcon },
  { label: "Settings", href: "/settings", icon: settingsIcon },
  { label: "Logout", href: "/logout", icon: logoutIcon },
];



export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] h-screen bg-[#FFFFFF] border-r border-[#E5E7EB] flex flex-col fixed left-0 top-0 font-[Inter,sans-serif]">
      
      {/* Logo */}
      <div className="h-[72px] flex items-center px-[20px] border-b border-[#F1F5F9]">
        <div className="flex items-center gap-[8px]">
          <div className="w-[28px] h-[28px] bg-[#1A9BA1] rounded-[6px] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <path d="M3 12h18M12 5l7 7-7 7" />
            </svg>
          </div>

          <span className="font-[700] text-[14px]">
            ConsulTOpen
          </span>
        </div>
      </div>

      {/* Scroll */}
      <div className="sidebar-scroll flex-1 overflow-y-auto p-[12px]">
        
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-[10px] px-[12px] py-[10px] rounded-[8px] text-[14px] font-[500] mb-[4px] no-underline ${
                isActive
                  ? "bg-[#1A9BA1] text-white"
                  : "text-[#334155]"
              }`}
            >
              <span className={isActive ? "opacity-100" : "opacity-[0.7]"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}

        <div className="h-[1px] bg-[#F1F5F9] my-[12px]" />

        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-[10px] px-[12px] py-[10px] rounded-[8px] text-[14px] font-[500] mb-[4px] no-underline ${
                isActive
                  ? "bg-[#1A9BA1] text-white"
                  : "text-[#334155]"
              }`}
            >
              <span className={isActive ? "opacity-100" : "opacity-[0.7]"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* User */}
      <div className="p-[12px]">
        <div className="flex items-center gap-[10px] p-[10px] bg-[#F8FAFC] rounded-[10px]">
          
          <div className="w-[36px] h-[36px] rounded-full bg-[#1A9BA1] text-white flex items-center justify-center font-[600] text-[12px]">
            AM
          </div>

          <div>
            <div className="text-[14px] font-[600]">
              Alex Miller
            </div>

            <div className="text-[10px] bg-[#FEF3C7] text-[#F59E0B] px-[6px] py-[2px] rounded-[10px] w-fit mt-[2px]">
              Pro
            </div>
          </div>
        </div>
      </div>

      {/* Scrollbar */}
      <style jsx>{`
        .sidebar-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .sidebar-scroll::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
      `}</style>
    </aside>
  );
}