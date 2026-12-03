/**
 * Parses YouTube or Spotify links into embeddable URLs for the vinyl player.
 */
export function parseMusicLink(url: string): {
  kind: 'audio' | 'spotify' | 'youtube' | 'none';
  embedUrl?: string;
} {
  const trimmed = url.trim();
  if (!trimmed) return { kind: 'none' };

  const spotifyMatch = trimmed.match(/open\.spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (spotifyMatch) {
    return {
      kind: 'spotify',
      embedUrl: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}?utm_source=generator&theme=0`,
    };
  }

  const ytWatchMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
  if (ytWatchMatch) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytWatchMatch[1]}?autoplay=1`,
    };
  }

  return { kind: 'audio', embedUrl: trimmed };
}
