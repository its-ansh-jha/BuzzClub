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
  const stem=optimized[src];
  if (!stem) return <img src={src} alt={alt} className={className} {...props} />;
  const small=Number(props.width)>0 && Number(props.width)<=60;
  const size=small ? Number(props.width)+"px" : Number(props.width)>0 ? "(min-width: 1440px) 240px, (min-width: 768px) 18vw, 36vw" : "(min-width: 768px) 480px, 90vw";
  const derivative=w=>"/client-logos/optimized/"+stem+"-"+w+".webp";
  return <img src={derivative(small?128:480)} srcSet={[128,480,960].map(w=>derivative(w)+" "+(stem==="swadhh-restaurant"&&w===960?720:w)+"w").join(", ")}
    sizes={size} alt={alt} className={`client-logo ${className}`} decoding="async" {...props}/>;
}
