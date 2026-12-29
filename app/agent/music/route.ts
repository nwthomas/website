import * as Sentry from "@sentry/nextjs";
import { getHourlyTopTracks, type SpotifyTrack } from "@/app/utils/spotify";

export const revalidate = 3600;

export async function GET() {
  let tracks: SpotifyTrack[];
  try {
    tracks = await getHourlyTopTracks();
  } catch (error) {
    Sentry.captureException(error);
    // Null body lets the WebMCP tool report top tracks as unavailable
    // instead of surfacing a misleading empty track list.
    return Response.json(null);
  }

  return Response.json(tracks.map(({ track, artists, album, url }) => ({ track, artists, album, url })));
}
