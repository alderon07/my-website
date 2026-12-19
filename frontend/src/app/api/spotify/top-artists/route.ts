import { getSpotifyAccessToken, fetchWithTimeout } from "../client";
import { SpotifyArtist } from "@/app/types/spotify";
export const dynamic = "force-dynamic";
export async function GET() {
  const token = await getSpotifyAccessToken();
  const unavailable = () => Response.json({ artists: null }, { status: 503 });
  if (!token) return unavailable();
  try {
    const response = await fetchWithTimeout(
      "https://api.spotify.com/v1/me/top/artists?limit=5&time_range=short_term",
      { headers: { Authorization: "Bearer " + token }, cache: "no-store" },
    );
    if (!response.ok) return unavailable();
    const {
      items,
    }: {
      items: (SpotifyArtist & {
        id: string;
        images?: { url: string; width: number }[];
      })[];
    } = await response.json();
    return Response.json(
      {
        artists: items.map(({ name, id, images }) => ({
          name,
          id,
          image:
            images
              ?.slice()
              .reverse()
              .find((image) => image.width >= 160)?.url ??
            images?.[0]?.url ??
            null,
        })),
      },
      { headers: { "Cache-Control": "public, max-age=600, s-maxage=3600" } },
    );
  } catch {
    return unavailable();
  }
}
