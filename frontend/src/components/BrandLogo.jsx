import React from "react";

// Both home links use the same artwork and CSS dimensions.
export default function BrandLogo() {
  return (
    <img
      src="/brand/buzz-club-logo.jpg"
      srcSet="/brand/buzz-club-logo-112.webp 112w, /brand/buzz-club-logo-168.webp 168w, /brand/buzz-club-logo.jpg 454w"
      sizes="(max-width: 760px) 36px, 42px"
      alt=""
      width="40"
      height="40"
    />
  );
}
