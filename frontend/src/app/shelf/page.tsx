"use client";
import { useState } from "react";
import Scene from "./Scene";
import { shelf as categories } from "../neon/data";
import Site from "../neon/Site";
import Collection from "./Collection";
import BoardGames from "./BoardGames";
const shelf = categories.filter(([name]) => name !== "Movies" && name !== "TV");
export default function Shelf() {
  const [i, choose] = useState(0);
  const name = shelf[i][0].toLowerCase();
  const category =
    name === "games" || name === "books" || name === "anime" || name === "manga"
      ? name
      : null;
  return (
    <Site page="/shelf">
      <div className="intro">
        <small>03 / personal collections</small>
        <h1>My shelf</h1>
        <p className="lead">
          What I play, watch and read when I close the editor.
        </p>
      </div>
      <div className="actions">
        {shelf.map(([name], k) => (
          <button
            aria-pressed={k === i}
            className={"chip " + (k === i ? "chosen" : "")}
            key={name}
            onClick={() => choose(k)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="split">
        <div className="visual scene" key={i}>
          <Scene category={shelf[i][0]} />
        </div>
        <article aria-live="polite">
          <small>
            0{i + 1} / {shelf[i][0]}
          </small>
          <h2 key={i} className="in">
            {shelf[i][1]}
          </h2>
          <p className="lead">{shelf[i][2]}</p>
          {!category && <small>First pick coming soon</small>}
          <div className="actions">
            <button
              className="chip"
              onClick={() => choose((i + 1) % shelf.length)}
            >
              Next shelf →
            </button>
          </div>
        </article>
      </div>
      {category && <Collection category={category} />}
      {category === "games" && <BoardGames />}
    </Site>
  );
}
