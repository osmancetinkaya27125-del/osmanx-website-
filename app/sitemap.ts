import type { MetadataRoute } from 'next';
import { getVideos, type Video } from '@/lib/youtube';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://proje-adiniz.vercel.app'; let videos: Video[] = []; try { videos = await getVideos(50); } catch {} return [{ url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 }, ...videos.map(v => ({ url: `${base}/belgesel/${v.id}`, lastModified: new Date(v.publishedAt), changeFrequency: 'monthly' as const, priority: 0.7 }))]; }
