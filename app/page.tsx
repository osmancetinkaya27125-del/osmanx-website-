import Link from 'next/link';
import VideoCard from '@/components/VideoCard';
import { getVideos, type Video } from '@/lib/youtube';
export const revalidate = 900;
const channelUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL || 'https://www.youtube.com/@Osmn.X';
export default async function Home() {
  let videos: Video[] = []; let unavailable = false;
  try { videos = await getVideos(24); } catch { unavailable = true; }
  return <main>
    <section className="hero"><div className="hero-grain"/><div className="hero-inner"><div className="eyebrow"><i/> BAĞIMSIZ BELGESEL PLATFORMU</div><h1>HER HİKÂYENİN<br/><em>BİR GERÇEĞİ</em> VAR.</h1><p>Tarihin gölgelerinde kalan olaylar, unutulmayan insanlar ve bilinmeyen gerçekler. Her belgeselde, hikâyenin ardındaki gerçeğin izini sürüyoruz.</p><div className="hero-actions"><Link className="button primary" href="#belgeseller">BELGESELLERİ KEŞFET <span>↗</span></Link><a className="button secondary" href={channelUrl} target="_blank" rel="noreferrer">YOUTUBE KANALI <span>▶</span></a></div><div className="hero-index">01 <span>—</span> GERÇEĞİN PEŞİNDE</div></div><div className="hero-side">OSMANX / DOCUMENTARY</div></section>
    <section className="intro" id="hakkimizda"><div className="section-kicker">01 / OSMANX HAKKINDA</div><div><h2>Merak ettiğin şeyin<br/>ötesine geç.</h2><p>OsmanX; gerçek olayları, çarpıcı tarihi dönüm noktalarını ve bugüne kadar gölgede kalmış hikâyeleri araştıran bağımsız bir belgesel kanalıdır. Amacımız yalnızca anlatmak değil, kaynaklara dayanarak anlamak ve sorgulatmak.</p></div></section>
    <section className="library" id="belgeseller"><div className="library-top"><div><div className="section-kicker">02 / VİDEO ARŞİVİ</div><h2>Son belgeseller</h2></div><span className="archive-label">YOUTUBE ARŞİVİ <b>↘</b></span></div>
      {videos.length ? <div className="video-grid">{videos.map((video, i) => <VideoCard key={video.id} video={video} index={i}/>)}</div> : <div className="empty"><span className="empty-mark">OX</span><h3>{unavailable ? 'Video arşivi şu anda yüklenemedi.' : 'Yeni hikâyeler burada.'}</h3><p>{unavailable ? 'YouTube API ayarlarını kontrol edin. Site yöneticisi .env değişkenlerini tamamlamalıdır.' : 'YouTube kanal bağlantısı yapıldığında son belgeseller otomatik olarak burada görünecek.'}</p></div>}
    </section>
    <section className="closing"><div className="section-kicker">03 / TAKİPTE KAL</div><h2>Hikâye burada<br/><em>bitmiyor.</em></h2><a className="button primary" href={channelUrl} target="_blank" rel="noreferrer">OSMANX'İ YOUTUBE'DA TAKİP ET ↗</a></section>
  </main>;
}
