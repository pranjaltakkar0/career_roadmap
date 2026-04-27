"use client";

import { useState } from "react";

export default function GreetingHeader() {
  const [input, setInput] = useState("");

  return (
    <div
      style={{
        display: "grid",
     
        gap: "20px",
      }}
      className="greeting-grid"
    >
  

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        
  
        <h2
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            margin: 0,
            color: "#1A9BA1", // ✅ green as per figma
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          Good morning, Alex! 👋
        </h2>

      
        <div
          style={{
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            padding: "16px 20px",
            gap: "6px",

            width: "100%",
            minHeight: "70px",

            background:
              "linear-gradient(89.35deg, #E6F7F5 4.51%, #F9FFF9 60.38%, #EDFBE9 95.38%)",

            borderLeft: "4px solid #1A9BA1",
            boxShadow: "0px 1px 3px rgba(0,0,0,0.05)",
            borderRadius: "6px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              fontSize: "15px",
              lineHeight: "22px",
              color: "#0E1A2B",
            }}
          >
            "The future belongs to those who believe in the beauty of their dreams."
          </p>

          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              color: "#6B7280",
            }}
          >
            — Eleanor Roosevelt
          </span>
        </div>
      </div>

   

<div
  style={{
    background: "linear-gradient(180deg, #FFFFFF 0%, #FEF8FB 100%)",
    borderRadius: "8px",
    border: "1px solid #EBEBEB",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    minHeight: "367px",
  }}
>
  {/* HEADER */}
  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    
  
    <div
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "#FFEEFE",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
    
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3C7 3 3 7 3 12C3 17 7 21 12 21C16 21 19 18 19 14C19 11 17 9 14 9C12 9 11 10 11 11C11 12 12 13 13 13C14 13 15 12 15 11"
          stroke="#EC4899"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>

    <span style={{ fontSize: "18px", fontWeight: 600, color: "#111827" }}>
      ConsultOpen AI
    </span>
  </div>

 
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
gap: "16px",
      flex: 1,
    }}
  >
    {/* PILLS */}
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: "20px",
        flexWrap: "wrap",
      }}
    >
      {[
        "What are the future benefits of choosing PCM in 11th?",
        "How to balance board exams and competitive prep?",
      ].map((text) => (
        <div
          key={text}
          onClick={() => setInput(text)}
          style={{
            height: "41px",
            padding: "0 16px",
            borderRadius: "9999px",
            border: "1px solid rgba(0,0,0,0.08)",
           background: "#F9FAFB",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "#4B5563",
              whiteSpace: "nowrap",
            }}
          >
            {text}
          </span>

        
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="#4B5563"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ))}
    </div>

    {/* INPUT */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: "#FFFFFF",
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: "6px",
        padding: "8px 8px 8px 16px",
        gap: "12px",
        height: "76px",
      }}
    >
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your specific question here..."
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          fontSize: "14px",
          color: "#111827",
        }}
      />

  
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "8px",
          background:
            "linear-gradient(135deg, #1B9BA2 -22.8%, #F69E0A 22.96%, #EC4899 60.37%, #1B9BA2 105.88%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
       
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 11.5L21 3L13.5 21L11 13L3 11.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</div>


      {/* RESPONSIVE */}
      <style>{`
        @media (max-width: 768px) {
          .greeting-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}