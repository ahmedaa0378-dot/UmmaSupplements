"use client";

import { useEffect, useRef } from "react";

/*
  A short, silent, looping film. Nothing downloads until it is on screen: a film hidden at this
  screen size (the desktop hero on a phone, say) never loads. It pauses when it leaves the view
  and stays on its poster for visitors who prefer reduced motion.
*/
export function LoopVideo({ src, poster, eager, label }: { src: string; poster?: string; eager?: boolean; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        // getClientRects is empty when the film is hidden by display: none
        if (entry.isIntersecting && video.getClientRects().length) {
          if (!video.getAttribute("src")) {
            video.preload = eager ? "auto" : "metadata";
            video.src = src;
          }
          video.play().catch(() => {});
        } else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src, eager]);

  return (
    <video
      ref={ref}
      aria-label={label}
      className="absolute inset-0 h-full w-full object-cover"
      poster={eager ? undefined : poster}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
