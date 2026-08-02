import React, { useState } from "react";

/**
 * SketchfabGlobe – embeds a real 3D Earth model from Sketchfab.
 * Model: "Earth" by nenjo (CC-BY)
 * https://sketchfab.com/3d-models/earth-8a3f6e66955e41d48762d75725d3ab52
 */
const MODEL_UID = "8a3f6e66955e41d48762d75725d3ab52";

const embedSrc =
  `https://sketchfab.com/models/${MODEL_UID}/embed` +
  `?autostart=1&autospin=0.3&preload=1&transparent=1` +
  `&ui_infos=0&ui_controls=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0` +
  `&ui_inspector=0&ui_annotations=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0` +
  `&ui_hint=0&ui_ar=0&ui_theme=dark&scrollwheel=0&dnt=1`;

export default function SketchfabGlobe({ className = "" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Fallback shimmer while iframe loads */}
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 rounded-full border border-[#242842] relative overflow-hidden">
            <div
              className="absolute inset-0 animate-pulse"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(255,200,61,0.25), transparent 60%)",
              }}
            />
          </div>
        </div>
      )}

      <iframe
        title="Buzz Club Global Reach"
        src={embedSrc}
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        style={{
          width: "100%",
          height: "100%",
          border: 0,
          background: "transparent",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.9s ease",
        }}
      />

      {/* Top gradient mask (hides Sketchfab default watermark corner) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16"
        style={{
          background:
            "linear-gradient(to bottom, #05070f 20%, rgba(5,7,15,0) 100%)",
        }}
      />
      {/* Bottom gradient mask */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background:
            "linear-gradient(to top, #05070f 20%, rgba(5,7,15,0) 100%)",
        }}
      />

      {/* Yellow glow overlay to match brand */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,200,61,0.10), transparent 60%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Attribution (required by CC-BY) */}
      <a
        href={`https://sketchfab.com/3d-models/earth-${MODEL_UID}`}
        target="_blank"
        rel="nofollow noreferrer"
        className="absolute bottom-1 right-2 text-[9px] tracking-wider uppercase text-white/20 hover:text-white/50 transition-colors z-10"
      >
        3D · Sketchfab
      </a>
    </div>
  );
}
