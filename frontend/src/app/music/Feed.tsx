"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import type { NowPlayingApiResponse } from "../types/spotify";
type Artist = { id: string; name: string; image: string | null };
export default function Feed() {
  const [track, setTrack] = useState<NowPlayingApiResponse>();
  const [artists, setArtists] = useState<Artist[] | null>();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function read(path: string) {
      const res = await fetch("/api/spotify/" + path, { signal });
      if (!res.ok) throw new Error("Spotify unavailable");
      return res.json();
    }
    async function refresh() {
      if (document.hidden) return;
      try {
        setTrack(await read("now-playing"));
      } catch {
        if (!signal.aborted) setTrack({ configured: false });
      }
    }
    read("top-artists?limit=5")
      .then((data) => setArtists(data.artists))
      .catch(() => {
        if (!signal.aborted) setArtists(null);
      });
    refresh();
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const playing = track?.configured && track.isPlaying;
  return (
    <>
      <div className="split">
        <div className="record" aria-hidden="true">
          <div className="soundwave">
            {Array.from({ length: 47 }, (_, i) => (
              <b
                key={i}
                style={{
                  animationDelay: -i * 0.19 + "s",
                  height: 16 + Math.abs(Math.sin(i * 0.42)) * 54 + "%",
                }}
              />
            ))}
          </div>
          <div
            className="vinyl"
            style={{ animationDuration: playing ? "7s" : "24s" }}
          >
            <div className="sticker" />
          </div>
        </div>
        <article aria-live="polite">
          <small>Spotify · now playing</small>
          {playing ? (
            <>
              <span className="eq" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h2>{track.title}</h2>
              <p className="lead">
                {track.artist} · {track.album}
              </p>
              <a className="pill" href={track.songUrl}>
                Open in Spotify ↗
              </a>
            </>
          ) : (
            <h2>
              {!track
                ? "Checking Spotify…"
                : track.configured
                  ? "Nothing playing"
                  : "Listening status unavailable"}
            </h2>
          )}
        </article>
      </div>
      <div className="bar">
        <h2>Top 5 artists</h2>
        <small>Spotify · past four weeks</small>
      </div>
      {artists?.length ? (
        <div className="artists">
          {artists.map(({ name, id, image }, i) => (
            <a
              className="artist"
              style={{ animationDelay: i * 45 + "ms" }}
              key={id}
              href={"https://open.spotify.com/artist/" + id}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              <span
                className="artistMark"
                style={{
                  background: ["#54f4e1", "#ff82bf", "#b9afff", "#ffd298"][
                    i % 4
                  ],
                }}
              >
                {name[0]}
                {image && (
                  <Image
                    src={image}
                    loading="eager"
                    width={160}
                    height={160}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                )}
              </span>
              {name}
              <span className="artistArrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p>
          {artists === undefined
            ? "Loading artists…"
            : artists
              ? "No listening history yet."
              : "Artist rankings unavailable."}
        </p>
      )}
    </>
  );
}
