import { NextResponse } from "next/server";
import type {
  SpotifyCurrentlyPlayingResponse,
  SpotifyArtist,
  NowPlayingApiResponse,
} from "@/app/types/spotify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { fetchWithTimeout, getSpotifyAccessToken } from "../client";
export async function GET() {
  const accessToken = await getSpotifyAccessToken();

  if (!accessToken) {
    return NextResponse.json<NowPlayingApiResponse>(
      { configured: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  let res: Response;
  try {
    res = await fetchWithTimeout(
      "https://api.spotify.com/v1/me/player/currently-playing",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      },
    );
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error("Spotify now-playing request timed out");
    }
    return NextResponse.json<NowPlayingApiResponse>(
      { configured: true, isPlaying: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  // Spotify returns 204 (No Content) when nothing is playing.
  if (res.status === 204 || res.status === 404) {
    return NextResponse.json<NowPlayingApiResponse>(
      { configured: true, isPlaying: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!res.ok) {
    return NextResponse.json<NowPlayingApiResponse>(
      { configured: true, isPlaying: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const data = (await res.json()) as SpotifyCurrentlyPlayingResponse;

  if (
    !data?.is_playing ||
    !data?.item?.external_urls?.spotify ||
    !data.item.artists?.length
  ) {
    return NextResponse.json<NowPlayingApiResponse>(
      { configured: true, isPlaying: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const item = data.item;
  const title = item.name;
  const artist = item.artists
    .map((a: SpotifyArtist) => a.name)
    .filter(Boolean)
    .join(", ");
  const album = item.album?.name ?? "";
  const albumImageUrl = item.album?.images?.[1]?.url;
  const songUrl = item.external_urls.spotify;

  return NextResponse.json<NowPlayingApiResponse>(
    {
      configured: true,
      isPlaying: true,
      title,
      artist,
      album,
      albumImageUrl,
      songUrl,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
