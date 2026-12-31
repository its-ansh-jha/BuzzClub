import React from "react";

// Display optimized derivatives of the exact original client artwork.
// The original files remain available unchanged. Mithila derivatives use the
// previous SVG's precise 1785 x 1785 viewport crop, preserving its artwork framing.
const optimized = {
  "/client-logos/chartered-commerce.png": "chartered-commerce",
  "/client-logos/photon-classes.jpg": "photon-classes",
  "/client-logos/swadhh-restaurant.jpg": "swadhh-restaurant",
  "/client-logos/mithila-heritage.png": "mithila-heritage",
};

export default function ClientLogo({src, alt = "", className = "", ...props}) {
  const stem = optimized[src];
  if (!stem) return <img src={src} alt={alt} className={className} {...props} />;
  const {sizes = "(min-width: 768px) 480px, 90vw", ...attributes} = props;
  const small = Number(props.width) > 0 && Number(props.width) <= 60;
  const compact = stem === "chartered-commerce" || stem === "mithila-heritage";
  // Only thumbnails and grid cards have a fixed width prop. Keep the full case studies unchanged.
  const widths = compact && props.width
    ? (small ? [108, 128, 256] : [108, 128, 256, 408, 480, 960])
    : [128, 480, 960];
  const derivative = w => `/client-logos/optimized/${stem}-${w}.webp`;
  const srcSet = widths.map(w => {
    const width = stem === "swadhh-restaurant" && w === 960 ? 720 : w;
    return `${derivative(w)} ${width}w`;
  }).join(", ");
  return (
    <img src={derivative(small ? 128 : 480)} srcSet={srcSet} sizes={sizes}
      alt={alt} className={`client-logo ${className}`} decoding="async" {...attributes} />
  );
}
