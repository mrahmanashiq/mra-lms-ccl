import axios from 'axios';

interface YouTubeVideoItem {
  id: string;
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default?: { url: string };
      medium?: { url: string };
      high?: { url: string };
    };
    position: number;
  };
  contentDetails: {
    videoId: string;
    videoPublishedAt?: string;
  };
}

interface YouTubePlaylistResponse {
  items: YouTubeVideoItem[];
  nextPageToken?: string;
}

/**
 * Fetches videos from a YouTube playlist using YouTube Data API v3
 */
export const fetchVideosFromPlaylist = async (
  playlistId: string,
  apiKey?: string
): Promise<Array<{
  youtubeVideoId: string;
  title: string;
  description: string;
  thumbnail: string;
  order: number;
  duration: number;
}>> => {
  if (!apiKey) {
    throw new Error('YouTube API key is required to fetch playlist videos. Please add YOUTUBE_API_KEY to your .env file.');
  }

  const videos: Array<{
    youtubeVideoId: string;
    title: string;
    description: string;
    thumbnail: string;
    order: number;
    duration: number;
  }> = [];

  let nextPageToken: string | undefined = undefined;
  let pageCount = 0;
  const maxPages = 10; // Limit to prevent excessive API calls

  do {
    try {
      // Fetch playlist items
      const playlistUrl: string = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${playlistId}&maxResults=50&key=${apiKey}${nextPageToken ? `&pageToken=${nextPageToken}` : ''}`;
      
      const playlistResponse = await axios.get<YouTubePlaylistResponse>(playlistUrl);
      
      const items: YouTubeVideoItem[] = playlistResponse.data.items || [];

      // Extract video IDs for batch duration fetching
      const videoIds: string[] = items.map((item: YouTubeVideoItem) => item.contentDetails?.videoId || item.id).filter(Boolean) as string[];

      // Fetch video durations in batch
      let videoDurations: { [key: string]: number } = {};
      if (videoIds.length > 0) {
        try {
          const videoDetailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${videoIds.join(',')}&key=${apiKey}`;
          const videoDetailsResponse = await axios.get<{
            items: Array<{
              id: string;
              contentDetails: { duration: string };
            }>;
          }>(videoDetailsUrl);

          videoDetailsResponse.data.items?.forEach((item: { id: string; contentDetails: { duration: string } }) => {
            const duration = parseDuration(item.contentDetails.duration);
            videoDurations[item.id] = duration;
          });
        } catch (error) {
          console.warn('Failed to fetch video durations:', error);
        }
      }

      // Process each video
      items.forEach((item: YouTubeVideoItem, index: number) => {
        const videoId = item.contentDetails?.videoId || item.id;
        const snippet = item.snippet;
        
        if (videoId && snippet) {
          const thumbnail = snippet.thumbnails?.high?.url || 
                          snippet.thumbnails?.medium?.url || 
                          snippet.thumbnails?.default?.url || 
                          '';

          videos.push({
            youtubeVideoId: videoId,
            title: snippet.title || 'Untitled Video',
            description: snippet.description || '',
            thumbnail: thumbnail,
            order: snippet.position !== undefined ? snippet.position : videos.length + index + 1,
            duration: videoDurations[videoId] || 0,
          });
        }
      });

      nextPageToken = playlistResponse.data.nextPageToken;
      pageCount++;

    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error(`Playlist not found or is private. For private playlists, you cannot use automatic import with just an API key. However, you can still manually add videos by copying their URLs one by one from your playlist!`);
      } else if (error.response?.status === 403) {
        if (error.response?.data?.error?.message?.includes('playlistItems')) {
          throw new Error(`Cannot access this playlist. It may be private. Private playlists require OAuth 2.0 authentication. However, you can still manually add videos from your private playlist by copying their URLs!`);
        }
        throw new Error(`YouTube API quota exceeded or API key invalid. Please check your YOUTUBE_API_KEY.`);
      } else if (error.response?.status === 400) {
        throw new Error(`Invalid playlist ID: ${playlistId}`);
      }
      throw new Error(`Failed to fetch playlist: ${error.message}`);
    }
  } while (nextPageToken && pageCount < maxPages);

  return videos;
};

/**
 * Parses ISO 8601 duration string to seconds
 * Example: "PT1H2M10S" -> 3730
 */
function parseDuration(duration: string): number {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;

  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);

  return hours * 3600 + minutes * 60 + seconds;
}

