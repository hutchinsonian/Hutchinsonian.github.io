"use client";

import { useEffect, useRef, useState } from "react";

type PublicationMediaProps = {
  name: string;
  poster: string;
  video?: string;
  alt: string;
  demoLabel: string;
};

export default function PublicationMedia({
  name,
  poster,
  video,
  alt,
  demoLabel,
}: PublicationMediaProps) {
  const figureRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [view, setView] = useState<"demo" | "teaser">(video ? "demo" : "teaser");
  const [visible, setVisible] = useState(false);
  const [activated, setActivated] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const showDemo = Boolean(video) && view === "demo" && !videoFailed;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setActivated(true);
      },
      { threshold: 0.15 },
    );
    if (figureRef.current) observer.observe(figureRef.current);

    return () => {
      preference.removeEventListener("change", updatePreference);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;

    if (visible && activated && showDemo && !reducedMotion) {
      // Native controls remain available when the browser blocks autoplay.
      void player.play().catch(() => {});
    } else {
      player.pause();
    }
  }, [visible, activated, showDemo, reducedMotion]);

  return (
    <figure className="paper-media" ref={figureRef}>
      <div className="media-stage">
        {showDemo ? (
          <video
            ref={videoRef}
            src={activated ? video : undefined}
            poster={poster}
            aria-label={`${name} ${demoLabel.toLowerCase()}`}
            muted
            loop
            playsInline
            controls
            preload="none"
            onError={() => setVideoFailed(true)}
          >
            <a href={poster}>View the {name} teaser</a>
          </video>
        ) : (
          <a href={poster} target="_blank" rel="noreferrer" aria-label={`Enlarge the ${name} teaser`}>
            <img src={poster} alt={alt} width="640" height="400" loading="lazy" decoding="async" />
          </a>
        )}
      </div>
      <figcaption className="media-caption">
        <span>{showDemo ? demoLabel : "Paper teaser"}</span>
        {video && !videoFailed ? (
          <div className="media-switch" role="group" aria-label={`${name} preview`}>
            <button type="button" aria-pressed={view === "demo"} onClick={() => setView("demo")}>
              Demo
            </button>
            <button type="button" aria-pressed={view === "teaser"} onClick={() => setView("teaser")}>
              Teaser
            </button>
          </div>
        ) : (
          <a href={poster} target="_blank" rel="noreferrer">Enlarge</a>
        )}
      </figcaption>
    </figure>
  );
}
