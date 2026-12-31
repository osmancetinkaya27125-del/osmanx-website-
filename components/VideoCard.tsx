import Link from 'next/link';
import type { Video } from '@/lib/youtube';
export default function VideoCard({ video, index }: { video: Video; index: number }) {
  return <Link className="video-card" href={`/belgesel/${video.id}`}><div className="thumb"><img src={video.thumbnail} alt={`${video.title} belgesel kapak görseli`} loading={index < 3 ? 'eager' : 'lazy'} /><span className="play">▶</span><span className="number">{String(index + 1).padStart(2, '0')}</span></div><div className="video-meta"><span>{new Date(video.publishedAt).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })}</span><span>OSMANX ORIGINAL</span></div><h3>{video.title}</h3><p>{video.description.replace(/\s+/g, ' ').slice(0, 115)}{video.description.length > 115 ? '…' : ''}</p></Link>;
}
