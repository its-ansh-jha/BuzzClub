import React, { useEffect, useRef } from "react";

/**
 * OrbitScene \u2013 pure CSS 3D scene: rotating rings + floating shapes
 * with mouse-parallax for depth. No external libs needed.
 */
export default function OrbitScene() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: "1400px" }}
    >
      <div
        className="relative w-[min(78vmin,720px)] h-[min(78vmin,720px)]"
        style={{
          transform:
            "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
        }}
      >
        {/* concentric rings */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor:
                i === 1
                  ? "rgba(255,200,61,0.9)"
                  : i === 2
                  ? "rgba(255,200,61,0.35)"
                  : "rgba(255,255,255,0.12)",
              transform: `scale(${1 - i * 0.16}) rotateX(${i * 22}deg) rotateY(${i * 10}deg)`,
              animation: `orbit ${18 + i * 8}s linear infinite`,
              transformStyle: "preserve-3d",
              boxShadow:
                i === 1
                  ? "0 0 60px rgba(255,200,61,0.35) inset"
                  : "none",
            }}
          />
        ))}

        {/* Yellow core */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full floaty"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #FFE58A, #ffc83d 45%, #B58500 100%)",
            boxShadow:
              "0 0 80px rgba(255,200,61,0.55), 0 0 160px rgba(255,200,61,0.25)",
          }}
        />

        {/* Floating cubes/dots */}
        {[
          { x: "12%", y: "18%", size: 22, delay: 0 },
          { x: "78%", y: "22%", size: 14, delay: 1.4 },
          { x: "18%", y: "78%", size: 30, delay: 0.7 },
          { x: "82%", y: "72%", size: 18, delay: 2.1 },
          { x: "50%", y: "8%", size: 12, delay: 3 },
          { x: "50%", y: "92%", size: 12, delay: 0.4 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-md floaty"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              transform: "translate(-50%, -50%)",
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg,#ffc83d,#FFE58A)"
                  : "rgba(255,255,255,0.9)",
              boxShadow:
                i % 2 === 0
                  ? "0 0 24px rgba(255,200,61,0.55)"
                  : "0 0 16px rgba(255,255,255,0.3)",
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        {/* Grid plane background */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,200,61,0.15) 0%, transparent 60%)",
            transform: "translateZ(-120px)",
          }}
        />
      </div>
    </div>
  );
}
