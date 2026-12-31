import Link from 'next/link';
const channelUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL || 'https://www.youtube.com/';
export default function Header() {
  return <header className="header"><Link className="brand" href="/" aria-label="OsmanX ana sayfa"><span className="brand-mark">O<span>X</span></span><span>OSMAN<span className="brand-x">X</span><small>GERÇEK HİKÂYELERİN İZİNDE</small></span></Link><nav><Link href="/#belgeseller">BELGESELLER</Link><Link href="/#hakkimizda">HAKKIMIZDA</Link><a href={channelUrl} target="_blank" rel="noreferrer">YOUTUBE ↗</a></nav></header>;
}
