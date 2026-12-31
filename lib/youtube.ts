export type Video = { id: string; title: string; description: string; publishedAt: string; thumbnail: string };
const API = 'https://www.googleapis.com/youtube/v3';
const key = process.env.YOUTUBE_API_KEY;
const channelId = process.env.YOUTUBE_CHANNEL_ID;
const channelHandle = process.env.YOUTUBE_CHANNEL_HANDLE || 'Osmn.X';

async function yt<T>(path: string): Promise<T> {
  if (!key) throw new Error('YOUTUBE_API_KEY ayarlanmamış.');
  const join = path.includes('?') ? '&' : '?';
  const response = await fetch(`${API}/${path}${join}key=${encodeURIComponent(key)}`, { next: { revalidate: 900 } });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`YouTube API hatası (${response.status}): ${detail.slice(0, 240)}`);
  }
  return response.json() as Promise<T>;
}

type ChannelResponse = { items?: Array<{ contentDetails?: { relatedPlaylists?: { uploads?: string } } }> };
type PlaylistResponse = { items?: Array<{ snippet: { title: string; description: string; publishedAt: string; resourceId: { videoId: string }; thumbnails?: { high?: { url: string }; medium?: { url: string }; default?: { url: string } } } }> };

export async function getVideos(maxResults = 24): Promise<Video[]> {
  if (!key) return [];
  const channelLookup = channelId && !channelId.includes('xxxx')
    ? `id=${encodeURIComponent(channelId)}`
    : `forHandle=${encodeURIComponent(channelHandle.replace(/^@/, ''))}`;
  const channel = await yt<ChannelResponse>(`channels?part=contentDetails&${channelLookup}`);
  const uploads = channel.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploads) return [];
  const playlist = await yt<PlaylistResponse>(`playlistItems?part=snippet&playlistId=${encodeURIComponent(uploads)}&maxResults=${Math.min(maxResults, 50)}`);
  return (playlist.items ?? []).map(({ snippet }) => ({
    id: snippet.resourceId.videoId,
    title: snippet.title,
    description: snippet.description ?? '',
    publishedAt: snippet.publishedAt,
    thumbnail: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.medium?.url ?? snippet.thumbnails?.default?.url ?? `https://i.ytimg.com/vi/${snippet.resourceId.videoId}/hqdefault.jpg`,
  }));
}

export async function getVideo(id: string): Promise<Video | null> {
  const videos = await getVideos(50);
  return videos.find((video) => video.id === id) ?? null;
}
