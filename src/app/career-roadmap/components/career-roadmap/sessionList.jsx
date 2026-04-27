"use client";


const sessions = [
  {
    id: 1,
    title: "Build Basics",
    description:
      "You'll build a strong foundation in foundational math and science principles.",
    status: "in_progress",
    tasksCompleted: 3,
    totalTasks: 6,
    progress: 80,
    tasks: [
      { id: 1, title: "Study Motion and Energy Concepts", subject: "Science", locked: true },
      { id: 2, title: "Study Motion and Energy Concepts", subject: "Science", locked: true },
      { id: 3, title: "Study Motion and Energy Concepts", subject: "Science", active: true },
      { id: 4, title: "Solve 20 Maths Question Daily", subject: "Maths", checked: true, score: 98 },
      { id: 5, title: "Watch a Science Concept Video", subject: "Video • 10 Mins", checked: true, completed: true },
    ],
  },
  {
    id: 2,
    title: "Strengthen Concepts",
    description: "Dive deeper into advanced topics to prepare for your board exams.",
    status: "locked",
  },
  {
    id: 3,
    title: "Score in Boards",
    description: "Achieve target scores in preliminary and final board examinations.",
    status: "locked",
  },
  {
    id: 4,
    title: "PCM Stream Selection",
    description: "Finalize stream choice based on aptitude and board results.",
    status: "locked",
  },
];


function TaskRow({ task }) {
  const isLocked = task.locked;
  const isCompleted = task.completed;
  const isScored = task.score;

  return (
    <div className="flex justify-between py-[10px]">
      <div className="flex gap-[10px]">
     
        <div
          className={`w-[18px] h-[18px] rounded-[4px] flex items-center justify-center ${
            task.checked ? "bg-[#1A9BA1]" : "bg-[#fff] border-[1.5px] border-[#CBD5E1]"
          } ${isCompleted || isScored ? "opacity-[0.6]" : ""}`}
        >
          {task.checked && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>


        <div
          className={
            isLocked
              ? "blur-[3px] opacity-[0.5]"
              : isCompleted || isScored
              ? "opacity-[0.5]"
              : ""
          }
        >
          <p
            className={`m-0 text-[12px] ${
              task.active ? "font-[600]" : "font-[500]"
            } ${
              isCompleted || isScored
                ? "line-through text-[#9CA3AF]"
                : "text-[#111827]"
            }`}
          >
            {task.title}
          </p>

          <div className="mt-[3px]">
            {task.subject === "Science" && (
              <span className="text-[10px] bg-[#EEF2FF] text-[#6366F1] px-[6px] py-[2px] rounded-[6px]">
                Science
              </span>
            )}

            {task.subject === "Maths" && (
              <span className="text-[10px] bg-[#FEF3C7] text-[#F59E0B] px-[6px] py-[2px] rounded-[6px]">
                Maths
              </span>
            )}

            {task.subject.includes("Video") && (
              <span className="text-[10px] text-[#EF4444]">
                {task.subject}
              </span>
            )}
          </div>
        </div>
      </div>

      {isLocked ? (
        <span className="text-[11px] text-[#9CA3AF]">Locked</span>
      ) : isScored ? (
        <div className="w-[42px] h-[42px] rounded-full border-[3px] border-[#1A9BA1] flex items-center justify-center text-[11px] font-[700] text-[#1A9BA1]">
          {task.score}%
        </div>
      ) : isCompleted ? (
        <span className="text-[11px]">Completed</span>
      ) : (
        <button className="text-[11px]">Continue</button>
      )}
    </div>
  );
}


function SessionCard({ session, isLast }) {
  const isLocked = session.status === "locked";
  const open = session.status === "in_progress";

  return (
    <div className="flex">

      <div className="w-[50px] flex flex-col items-center">
        <div
          className={`w-[32px] h-[32px] rounded-full flex items-center justify-center ${
            session.status === "in_progress"
              ? "bg-[#1A9BA1]"
              : session.status === "locked"
              ? "bg-[#F3F4F6]"
              : "bg-[#E5E7EB]"
          }`}
        >
          {session.status === "in_progress" && (
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5" fill="none">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}

          {session.status === "locked" && (
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="#9CA3AF" strokeWidth="2" fill="none">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          )}
        </div>

        {!isLast && <div className="w-[2px] flex-1 bg-[#E5E7EB]" />}
      </div>

  
      <div className="flex-1 pb-[16px]">
        <div
          className={`rounded-[12px] border-[1.5px] ${
            session.status === "in_progress"
              ? "border-[#1A9BA1]"
              : "border-[#E5E7EB]"
          } bg-[#fff] ${isLocked ? "opacity-[0.6]" : ""}`}
        >
          {/* Header */}
          <div className="p-[20px]">
            <div className="flex justify-between items-center">
              <h3 className="m-0 text-[15px]">{session.title}</h3>

              {isLocked && (
                <div className="flex items-center gap-[6px] text-[#9CA3AF] text-[11px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" stroke="#9CA3AF" strokeWidth="2" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Locked
                </div>
              )}

              {session.status === "in_progress" && (
                <span className="bg-[#ECFEFF] text-[#1A9BA1] text-[11px] px-[10px] py-[4px] rounded-[999px]">
                  In Progress
                </span>
              )}
            </div>

            <p className="text-[12px] text-[#71828A]">{session.description}</p>

            {open && (
              <>
                <div className="flex justify-between">
                  <span className="text-[12px]">
                    {session.tasksCompleted} of {session.totalTasks}
                  </span>
                  <span className="text-[#1A9BA1]">{session.progress}%</span>
                </div>

                <div className="h-[8px] bg-[#E5E7EB] rounded-[999px]">
                  <div
                    className="h-full rounded-[999px] bg-[linear-gradient(90deg,#1A9BA1,#22C55E)]"
                    style={{ width: `${session.progress}%` }}
                  />
                </div>
              </>
            )}
          </div>

    
          {open && (
            <div className="px-[20px] pb-[12px] border-t border-[#eee]">
              {session.tasks.map((t) => (
                <TaskRow key={t.id} task={t} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


export default function SessionsList() {
  return (
    <div>
      {sessions.map((s, i) => (
        <SessionCard key={s.id} session={s} isLast={i === sessions.length - 1} />
      ))}
    </div>
  );
}