import React from "react";

export default function Marquee({ items = [], size = "md", reverse = false, accent = false }) {
  const sizeClass =
    size === "lg"
      ? "text-[clamp(56px,10vw,160px)]"
      : size === "md"
      ? "text-[clamp(28px,5vw,64px)]"
      : "text-[clamp(18px,2vw,28px)]";

  const list = [...items, ...items];

  return (
    <div className="overflow-hidden py-3">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {list.map((it, i) => (
          <div key={i} className={`flex items-center gap-8 pr-8 font-display ${sizeClass}`}>
            <span
              className={
                accent && i % 2 === 1
                  ? "text-[#F5C518]"
                  : accent && i % 2 === 0
                  ? "text-outline"
                  : "text-white"
              }
            >
              {it}
            </span>
            <span className="w-3 h-3 rounded-full bg-[#F5C518] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
