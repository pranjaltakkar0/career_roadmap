
import SessionsList from "./components/career-roadmap/sessionList";
import JourneyProgress from "./components/career-roadmap/journeryProgress";
import QuickLearningResources from "./components/career-roadmap/quickLearningResource";
import SpecialRecommendation from "./components/career-roadmap/specialRecommendation";

export default function CareerRoadmapPage() {
  return (
    <div className="font-[Inter,sans-serif]">
      
      {/* Header */}
      <div className="mb-[24px]">
        <h1 className="text-[20px] font-[700] text-[#0F1720] m-0">
          Sessions
        </h1>

        <p className="text-[13px] text-[#71828A] mt-[4px]">
          Track your learning milestones and prepare for the PCM stream selection.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-[1fr_340px] gap-[20px] items-start roadmap-grid">
        
        {/* Left */}
        <div className="flex flex-col gap-[16px]">
          <SessionsList />
        </div>

        {/* Right */}
        <div className="flex flex-col gap-[16px]">
          <JourneyProgress />
          <SpecialRecommendation />
          <QuickLearningResources />
        </div>
      </div>

      {/* SAME MEDIA QUERY (unchanged behavior) */}
      <style>{`
        @media (max-width: 1024px) {
          .roadmap-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}