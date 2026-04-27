import GreetingHeader from "./dashboard/components/dashboard/greetingHeader";
import TodaysFocus from "./dashboard/components/dashboard/todaysfocus";
import CareerRoadmapStrip from "./dashboard/components/dashboard/careerRoadmapStrip";
import BuildBasics from "./dashboard/components/dashboard/buildbasic";
import MindGym from "./dashboard/components/dashboard/MindGym";
import SkillsProgress from "./dashboard/components/dashboard/skillProgress";
import MoodAndRecommendation from "./dashboard/components/dashboard/moodActivity";

export default function DashboardPage() {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {/* Row 1 */}
      <GreetingHeader />

      {/* Row 2 */}
      <TodaysFocus />

      {/* Row 3 */}
      <CareerRoadmapStrip />

      {/* MAIN GRID */}
      <div
        className="main-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          alignItems: "start",
        }}
      >
 
        <BuildBasics />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* TOP */}
          <MoodAndRecommendation />

       
        
        </div>
      
            <MindGym />
            <SkillsProgress />
        
      </div>

   
      <style>{`
        @media (max-width: 1024px) {
          .main-grid {
            grid-template-columns: 1fr !important;
          }

          .inner-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}