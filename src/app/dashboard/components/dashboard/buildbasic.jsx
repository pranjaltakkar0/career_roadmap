"use client";
import { useState } from "react";

const initialTasks = [
  { id: 1, title: "Physics Algebra Problems Info", subject: "Maths", locked: true },
  { id: 2, title: "Physics Algebra Problems Info", subject: "Maths", locked: true },
  { id: 3, title: "Study Motion and Energy Concepts", subject: "Science", checked: false, action: "Continue" },
  { id: 4, title: "Solve 20 Maths Question Daily", subject: "Maths", checked: true, score: 98 },
  { id: 5, title: "Watch a Science Concept Video", subject: "Exploration", checked: true, completed: true },
  { id: 6, title: "Follow a Monthly Study Plan", subject: "Habit", checked: true, completed: true },
];

function getBadgeStyle(subject) {
  switch (subject) {
    case "Science":
      return { bg: "#FEF3C7", color: "#D97706" };
    case "Maths":
      return { bg: "#DCFCE7", color: "#16A34A" };
    case "Exploration":
      return { bg: "#DCFCE7", color: "#16A34A" };
    case "Habit":
      return { bg: "#FCE7F3", color: "#DB2777" };
    default:
      return { bg: "#F1F5F9", color: "#64748B" };
  }
}

function Badge({ label }) {
  const style = getBadgeStyle(label);
  return (
    <span
      className="text-[10px] font-[600] px-[8px] py-[2px] rounded-[999px]"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {label}
    </span>
  );
}

function SqCheck({ checked, locked }) {
  if (locked) {
    return (
      <div className="w-[15px] h-[15px] rounded-[3px] border-[1.5px] border-[#E5E7EB] bg-[#F3F4F6]" />
    );
  }

  if (checked) {
    return (
      <div className="w-[15px] h-[15px] rounded-[3px] bg-[#1A9BA1] flex items-center justify-center">
        <svg width="9" height="9" viewBox="0 0 24 24" stroke="white" strokeWidth="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-[15px] h-[15px] rounded-[3px] border-[1.5px] border-[#CBD5E1]" />
  );
}

export default function BuildBasics() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggle = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        !t.locked && t.id === id ? { ...t, checked: !t.checked } : t
      )
    );

  return (
    <div className="bg-[#FFFFFF] rounded-[12px] border-[1.5px] border-[rgba(0,0,0,0.08)] px-[20px] py-[18px]">
      
      {/* Header */}
      <div className="flex justify-between mb-[14px]">
        <h3 className="text-[14px] font-[700] m-0">
          Build Basics
        </h3>

        <span className="text-[10px] font-[600] text-[#1A9BA1] bg-[rgba(26,155,161,0.1)] px-[10px] py-[3px] rounded-[10px]">
          4 Projects
        </span>
      </div>

      {/* Tasks */}
      {tasks.map((task, idx) => (
        <div key={task.id}>
          
          <div
            onClick={() => !task.locked && toggle(task.id)}
            className={`flex items-center justify-between py-[12px] relative ${
              task.locked ? "bg-[#F9FAFB] cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            
            {/* Left */}
            <div className="flex items-center gap-[10px] flex-1">
              <SqCheck checked={task.checked} locked={task.locked} />

              <div>
                <p
                  className={`text-[13px] m-0 font-[500] ${
                    task.locked
                      ? "text-[#9CA3AF]"
                      : "text-[#0F1720]"
                  } ${task.completed ? "line-through" : ""}`}
                >
                  {task.title}
                </p>

                {!task.locked && (
                  <div className="mt-[4px]">
                    <Badge label={task.subject} />
                  </div>
                )}
              </div>
            </div>

            {/* Right */}
            {task.locked && (
              <div className="flex items-center gap-[10px]">
                <span className="text-[11px] text-[#9CA3AF]">Locked</span>

                <button className="text-[11px] font-[600] text-[#9CA3AF] bg-[#F1F5F9] rounded-[6px] px-[12px] py-[4px]">
                  Start
                </button>
              </div>
            )}

            {task.score !== undefined && (
              <div className="w-[42px] h-[42px] rounded-full border-[2px] border-[#1A9BA1] flex flex-col items-center justify-center">
                <span className="text-[11px] font-[700] text-[#1A9BA1]">
                  {task.score}%
                </span>
                <span className="text-[8px] text-[#71828A]">Score</span>
              </div>
            )}

            {task.completed && !task.score && (
              <span className="text-[12px] text-[#1A9BA1]">
                Completed
              </span>
            )}

            {task.action && (
              <button className="text-[12px] font-[600] text-[#1A9BA1] bg-transparent border-none">
                {task.action}
              </button>
            )}
          </div>

          {idx < tasks.length - 1 && (
            <div className="border-t border-[#F1F5F9]" />
          )}
        </div>
      ))}
    </div>
  );
}