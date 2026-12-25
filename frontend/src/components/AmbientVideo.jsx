import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

// Decorative films load on demand and stop when offscreen or in a hidden tab.
export default function AmbientVideo({
  src,
  poster,
  label,
  className = "",
  eager = false,
}) {
  const container = useRef(null);
  const video = useRef(null);
  const reduced = useReducedMotion();
  const saveData =
    typeof navigator !== "undefined" && navigator.connection?.saveData;
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const [loaded, setLoaded] = useState(false);
  const [userPaused, setUserPaused] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const wantsMotion =
    userPaused === false || (userPaused === null && !reduced && !saveData);
  const shouldPlay = visible && tabVisible && wantsMotion && !failed;

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (shouldPlay) setLoaded(true);
  }, [shouldPlay]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let cancelled = false;
    if (loaded && shouldPlay) {
      element.play()?.catch(() => {
        if (!cancelled) setPlaying(false);
      });
    } else {
      element.pause();
    }
    return () => {
      cancelled = true;
      element.pause();
    };
  }, [loaded, shouldPlay]);

  return (
    <div ref={container} className={`ambient-video ${className}`}>
      <img
        className="ambient-video-poster"
        src={poster}
        alt=""
        aria-hidden="true"
        loading={eager ? "eager" : "lazy"}
        width="1280"
        height="720"
      />
      {!failed && (
        <video
          ref={video}
          src={loaded ? src : undefined}
          poster={poster}
          autoPlay={loaded && shouldPlay}
          muted
          loop
          playsInline
          preload={eager ? "auto" : "metadata"}
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        />
      )}
      {!failed && (
        <button
          type="button"
          className="ambient-video-toggle"
          onClick={() => {
            setUserPaused(playing);
            if (!playing) {
              setLoaded(true);
              // Retry inside the click gesture if a browser rejected autoplay.
              if (loaded) video.current?.play()?.catch(() => setPlaying(false));
            }
          }}
          aria-label={`${playing ? "Pause" : "Play"} ${label}`}
          aria-pressed={playing}
        >
          {playing ? (
            <Pause size={16} aria-hidden="true" />
          ) : (
            <Play size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
