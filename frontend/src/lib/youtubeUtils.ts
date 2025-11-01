/**
 * Extracts YouTube Playlist ID from various URL formats
 */
export const extractPlaylistId = (urlOrId: string): string | null => {
  if (!urlOrId || urlOrId.trim() === '') return null;

  const trimmed = urlOrId.trim();

  // If it's already just an ID (no special characters except hyphens and underscores)
  if (/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
    return trimmed;
  }

  // Extract from different URL formats
  const patterns = [
    /[?&]list=([a-zA-Z0-9_-]+)/, // youtube.com/watch?v=xxx&list=PLxxxxx
    /\/playlist\?list=([a-zA-Z0-9_-]+)/, // youtube.com/playlist?list=PLxxxxx
    /^.*youtube\.com\/.*[?&]list=([a-zA-Z0-9_-]+)/, // General YouTube URL with list parameter
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
};

/**
 * Extracts YouTube Video ID from various URL formats
 */
export const extractVideoId = (urlOrId: string): string | null => {
  if (!urlOrId || urlOrId.trim() === '') return null;

  const trimmed = urlOrId.trim();

  // If it's already just an ID (usually 11 characters)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // Extract from different URL formats
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/, // youtube.com/watch?v=xxxxx
    /youtu\.be\/([a-zA-Z0-9_-]{11})/, // youtu.be/xxxxx
    /\/embed\/([a-zA-Z0-9_-]{11})/, // youtube.com/embed/xxxxx
    /^.*youtube\.com\/.*[?&]v=([a-zA-Z0-9_-]{11})/, // General YouTube URL with v parameter
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
};

/**
 * Validates if a string could be a YouTube playlist ID
 */
export const isValidPlaylistId = (id: string): boolean => {
  // YouTube playlist IDs typically start with PL, LL, FL, or UU and are 13-42 characters
  return /^[PLFULX][LISL][\w-]{10,40}$/.test(id);
};

/**
 * Gets a helpful message about the format
 */
export const getPlaylistIdHint = (): string => {
  return 'You can paste the full YouTube playlist URL or just the Playlist ID.\nExamples:\n• https://www.youtube.com/playlist?list=PLxxxxx\n• https://www.youtube.com/watch?v=xxx&list=PLxxxxx\n• PLxxxxxxxxxxxxxxxxxxxx';
};

