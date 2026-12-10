"use client";

import { useEffect, useRef, useState } from "react";

// Shows /images/affairs-logo.png (white logo on black/transparent).
// Falls back to a text wordmark if that file isn't there yet.
export default function AffairsLogo() {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);

  // The image can fail before React hydrates, so check once on mount too.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <span className="affairs-wordmark display">Affairs</span>;
  return (
    <img
      ref={ref}
      className="affairs-logo"
      src="/images/affairs-logo.png"
      alt="Affairs"
      onError={() => setFailed(true)}
    />
  );
}
