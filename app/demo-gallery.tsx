"use client";

import { useId, useRef, useState } from "react";

type Demo = { image: string; video: string; title: string };

export default function DemoGallery({ demos }: { demos: Demo[] }) {
  const [activeDemo, setActiveDemo] = useState<Demo | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function openDemo(demo: Demo) {
    setActiveDemo(demo);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="report-demos">
        {demos.map((demo) => (
          <button className="demo-still" key={demo.video} type="button"
            aria-haspopup="dialog" aria-label={`Play ${demo.title}`}
            onClick={() => openDemo(demo)}>
            <span className="demo-thumbnail">
              <img src={`/openhumaniom/${demo.image}`} width="1280" height="720"
                loading="lazy" alt="" />
              <span className="demo-play" aria-hidden="true">▶</span>
            </span>
            <span>{demo.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="demo-player" aria-labelledby={titleId}
        onClose={() => setActiveDemo(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="demo-player-content">
          <div className="demo-player-header">
            <strong id={titleId}>{activeDemo?.title}</strong>
            <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}>×</button>
          </div>
          {activeDemo && (
            <video key={activeDemo.video} src={`/openhumaniom/${activeDemo.video}`}
              poster={`/openhumaniom/${activeDemo.image}`} controls autoPlay playsInline
              preload="none" aria-labelledby={titleId} />
          )}
        </div>
      </dialog>
    </>
  );
}
