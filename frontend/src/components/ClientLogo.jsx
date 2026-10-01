import React from "react";

// The supplied Mithila file is 3375 × 6000; the actual artwork occupies
// (811, 2254)–(2496, 3934). Frame that artwork with a small, even margin.
// An SVG viewport preserves the original pixels and transparent background.
export default function ClientLogo({
  src,
  alt = "",
  className = "",
  ...props
}) {
  if (!src.endsWith("/mithila-heritage.png")) {
    return <img src={src} alt={alt} className={className} {...props} />;
  }

  const { loading, ...dimensions } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="761 2201 1785 1785"
      preserveAspectRatio="xMidYMid meet"
      className={`client-logo ${className}`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      focusable="false"
      {...dimensions}
    >
      <image href={src} x="0" y="0" width="3375" height="6000" />
    </svg>
  );
}
