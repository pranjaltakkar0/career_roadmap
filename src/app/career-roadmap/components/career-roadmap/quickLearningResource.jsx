"use client";

const resources = [
  {
    id: 1,
    title: "Motion & Energy Explained in 10 Minutes",
    source: "Channel: Khan Academy",
    type: "video",
  },
  {
    id: 2,
    title: "Motion & Energy Pdf",
    source: "NCERT",
    type: "pdf",
  },
];

function VideoIcon() {
  return (
    <div className="w-[32px] h-[32px] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center shrink-0">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#EF4444">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    </div>
  );
}

function PdfIcon() {
  return (
    <div className="w-[32px] h-[32px] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center shrink-0">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#EF4444"
        strokeWidth="1.8"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    </div>
  );
}

export default function QuickLearningResources() {
  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E7EB] p-[16px]">
      
     
      <div className="flex items-center gap-[8px] mb-[14px]">
        <div className="w-[14px] h-[14px] rounded-[3px] bg-[#EF4444]" />

        <h3 className="text-[13px] font-[600] text-[#111827] m-0">
          Quick Learning Resources
        </h3>
      </div>

      {/* List */}
      <div className="flex flex-col gap-[14px]">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="flex items-center justify-between gap-[10px]"
          >
           
            <div className="flex items-center gap-[10px] flex-1 min-w-0">
              {resource.type === "video" ? <VideoIcon /> : <PdfIcon />}

              <div className="min-w-0">
                <p className="text-[13px] font-[500] text-[#111827] m-0 leading-[1.3] overflow-hidden text-ellipsis whitespace-nowrap">
                  {resource.title}
                </p>

                <p className="text-[11px] text-[#6B7280] mt-[2px]">
                  {resource.source}
                </p>
              </div>
            </div>

         
            <button className="bg-transparent border-none cursor-pointer text-[#14B8A6] p-[4px] rounded-[6px] shrink-0">
              {resource.type === "video" ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}