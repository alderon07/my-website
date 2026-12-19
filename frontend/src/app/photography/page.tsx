"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import Site from "../neon/Site";
import { groups, photos } from "../neon/data";
export default function Gallery() {
  const [filter, setFilter] = useState("All"),
    [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = photos.filter((p) => filter === "All" || p.group === filter);
  const current = list[index];
  function step(n: number) {
    setIndex((i) => (i + n + list.length) % list.length);
  }
  return (
    <Site page="/photography">
      <div className="intro">
        <small>02 / Through my lens</small>
        <h1>Photography</h1>
        <p className="lead">
          Sometimes it’s the whole landscape. Sometimes it’s the little orange
          frog hiding in the moss.
        </p>
      </div>
      <div className="bar">
        <a href="https://naqi.darkroom.com/">Print shop ↗</a>
        <small>{list.length} photographs</small>
      </div>
      <div className="actions">
        {groups.map((g) => (
          <button
            key={g}
            className={"chip " + (g === filter ? "chosen" : "")}
            aria-pressed={g === filter}
            onClick={() => {
              setIndex(0);
              setFilter(g);
            }}
          >
            {g}
          </button>
        ))}
      </div>
      <br />
      <div className="gallery">
        {list.map((p) => (
          <button
            className="photo in"
            key={p.src}
            onClick={() => {
              setIndex(list.indexOf(p));
              dialog.current?.showModal();
            }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width:760px) 45vw, 390px"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <Image
          className="in"
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={1920}
          height={1280}
          sizes="90vw"
        />
        <div className="bar">
          <button aria-label="previous" onClick={() => step(-1)}>
            ←
          </button>
          <span>
            {index + 1}/{list.length} · {current.alt}
          </span>
          <button aria-label="next" onClick={() => step(1)}>
            →
          </button>
          <button onClick={() => dialog.current?.close()}>close ×</button>
        </div>
      </dialog>
    </Site>
  );
}
