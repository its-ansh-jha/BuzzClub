import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./elastic-contact-link.css";

// Local coordinates: x runs along the rim, y points out toward the pointer.
const strands = [
  { root: -16, width: 1.4, bow: -9 },
  { root: -7, width: 3.7, bow: -3 },
  { root: 3, width: 2.5, bow: 6 },
  { root: 14, width: 1.6, bow: 10 },
];

function ribbon({ root, width, bow }, tipX, length, sway) {
  const bend = tipX * 0.65 + bow + sway;
  return `M ${root - width} -7
    C ${root - width} ${length * 0.32}, ${bend - 1} ${length * 0.66}, ${tipX - 0.8} ${length}
    Q ${tipX} ${length + 1.6}, ${tipX + 0.8} ${length}
    C ${bend + 1} ${length * 0.66}, ${root + width} ${length * 0.22}, ${root + width} -7 Z`;
}

export default function ElasticContactLink({ children, compact = false }) {
  const linkRef = useRef(null);
  const strandsRef = useRef(null);
  const dragged = useRef(false);

  useEffect(() => {
    const link = linkRef.current;
    const group = strandsRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tracking, bounds, pointerId, frame, lastTime, touchStart;
    let x, y, targetX, targetY, attachment;
    let releasing = false;

    function reset() {
      tracking?.abort();
      tracking = null;
      attachment = null;
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      releasing = false;
      group.style.visibility = "hidden";
      link.style.removeProperty("--pull-x");
      link.style.removeProperty("--pull-y");
      link.style.removeProperty("--shine-x");
    }

    // The nearest point on the capsule's center line gives its rounded edge normal.
    function edge(px, py) {
      const radius = bounds.height / 2;
      const cx = Math.max(radius, Math.min(bounds.width - radius, px));
      const dx = px - cx;
      const dy = py - radius;
      const distance = Math.hypot(dx, dy);
      const nx = dx / (distance || 1);
      const ny = dy / (distance || 1);
      return { x: cx + nx * radius, y: radius + ny * radius, nx, ny, length: distance - radius };
    }

    function paint(time) {
      const dt = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      const follow = 1 - Math.exp(-dt / (releasing ? 42 : 23));
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      const rim = edge(x, y);
      const length = Math.max(0, rim.length);
      const pull = Math.min(length / 20, 3);
      link.style.setProperty("--pull-x", `${rim.nx * pull}px`);
      link.style.setProperty("--pull-y", `${rim.ny * pull}px`);
      link.style.setProperty("--shine-x", `${Math.max(0, Math.min(100, 100 * x / bounds.width))}%`);
      group.style.visibility = length > 1 ? "visible" : "hidden";
      if (length > 1) {
        // Hold on to the exit point, letting the threads slip around the curved rim.
        attachment ??= rim;
        const drift = (attachment.x - rim.x) * rim.ny - (attachment.y - rim.y) * rim.nx;
        const slack = Math.min(32, length * 0.6);
        const offset = Math.max(-slack, Math.min(slack, drift));
        const base = edge(rim.x + rim.ny * offset, rim.y - rim.nx * offset);
        const tipX = (x - base.x) * base.ny - (y - base.y) * base.nx;
        const tipY = (x - base.x) * base.nx + (y - base.y) * base.ny;
        const angle = Math.atan2(-base.nx, base.ny) * 180 / Math.PI;
        group.setAttribute("transform", `translate(${base.x} ${base.y}) rotate(${angle})`);
        const sideSpeed = (targetX - x) * base.ny - (targetY - y) * base.nx;
        const sway = Math.max(-15, Math.min(15, -sideSpeed));
        strands.forEach((strand, i) => {
          group.children[i].setAttribute("d", ribbon(strand, tipX, tipY, sway));
        });
      } else {
        attachment = null;
      }
      frame = 0;
      if (Math.hypot(targetX - x, targetY - y) > 0.2) schedule();
      else if (releasing) reset();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function release() {
      if (!tracking || releasing) return;
      const rim = edge(x, y);
      if (rim.length <= 1) {
        reset();
        return;
      }
      releasing = true;
      targetX = rim.x - rim.nx * 3;
      targetY = rim.y - rim.ny * 3;
      schedule();
    }

    function move(event) {
      if (event.pointerId !== pointerId || releasing) return;
      if (touchStart && Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) > 10) {
        dragged.current = true;
      }
      const px = event.clientX - bounds.left;
      const py = event.clientY - bounds.top;
      if (edge(px, py).length > (compact ? 110 : 145)) {
        release();
        return;
      }
      targetX = px;
      targetY = py;
      schedule();
    }

    function start(event) {
      if (!event.isPrimary) return;
      if (event.type === "pointerdown") dragged.current = false;
      if (reduced.matches || (event.pointerType === "touch" && event.type !== "pointerdown")) return;
      if (tracking && !releasing && pointerId === event.pointerId) return;
      reset();
      bounds = link.getBoundingClientRect();
      pointerId = event.pointerId;
      touchStart = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
      x = targetX = event.clientX - bounds.left;
      y = targetY = event.clientY - bounds.top;
      tracking = new AbortController();
      const options = { signal: tracking.signal, passive: true };
      window.addEventListener("pointermove", move, options);
      window.addEventListener("pointerup", e => {
        if (e.pointerId === pointerId && touchStart) release();
      }, options);
      window.addEventListener("pointercancel", e => {
        if (e.pointerId === pointerId) reset();
      }, options);
      window.addEventListener("pointerout", e => {
        if (e.pointerId === pointerId && !e.relatedTarget) release();
      }, options);
      window.addEventListener("blur", reset, options);
      window.addEventListener("resize", reset, options);
      window.addEventListener("scroll", reset, { ...options, capture: true });
      schedule();
    }

    link.addEventListener("pointerenter", start);
    link.addEventListener("pointerdown", start);
    reduced.addEventListener("change", reset);
    return () => {
      reset();
      link.removeEventListener("pointerenter", start);
      link.removeEventListener("pointerdown", start);
      reduced.removeEventListener("change", reset);
    };
  }, [compact]);

  return (
    <Link
      ref={linkRef}
      to="/contact"
      className={`elastic-contact${compact ? " elastic-contact--compact" : ""}`}
      draggable={false}
      onClick={event => {
        if (event.detail > 0 && dragged.current) event.preventDefault();
        dragged.current = false;
      }}
    >
      <svg className="elastic-contact__threads" aria-hidden="true" focusable="false">
        <g ref={strandsRef}>
          {strands.map(strand => <path key={strand.root} />)}
        </g>
      </svg>
      <span className="elastic-contact__face">
        {children}
        <ArrowUpRight size={compact ? 16 : 19} aria-hidden="true" />
      </span>
    </Link>
  );
}
