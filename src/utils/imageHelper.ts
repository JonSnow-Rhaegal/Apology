/**
 * Compresses an uploaded image file on the client so photos can be stored
 * smoothly in localStorage without hitting browser quota limits.
 */
export function compressImageFile(file: File, maxDimension = 1000, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Reads a small audio file into a Data URL (for <audio> playback).
 * If larger than 4MB, creates an Object URL for active session playback.
 */
export function readAudioFile(file: File): Promise<{ url: string; persisted: boolean }> {
  return new Promise((resolve, reject) => {
    if (file.size > 3.5 * 1024 * 1024) {
      resolve({ url: URL.createObjectURL(file), persisted: false });
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected audio file.'));
    reader.onload = () => {
      resolve({ url: reader.result as string, persisted: true });
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Parses YouTube or Spotify links into embeddable URLs if applicable.
 */
export function parseMusicLink(url: string): {
  kind: 'audio' | 'spotify' | 'youtube' | 'none';
  embedUrl?: string;
} {
  const trimmed = url.trim();
  if (!trimmed) return { kind: 'none' };

  // Spotify track / album / playlist
  const spotifyMatch = trimmed.match(/open\.spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (spotifyMatch) {
    return {
      kind: 'spotify',
      embedUrl: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}?utm_source=generator&theme=0`,
    };
  }

  // YouTube watch or youtu.be
  const ytWatchMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
  if (ytWatchMatch) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytWatchMatch[1]}?autoplay=1`,
    };
  }

  return { kind: 'audio', embedUrl: trimmed };
}
