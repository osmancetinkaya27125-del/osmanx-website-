import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://proje-adiniz.vercel.app';
const name = process.env.NEXT_PUBLIC_CHANNEL_NAME || 'OsmanX';
export const metadata: Metadata = { metadataBase: new URL(site), title: { default: 'OsmanX | Gerçek Hikâyelerin İzinde', template: '%s | OsmanX' }, description: 'Tarihin, gizemlerin ve gerçek olayların bilinmeyen yönlerini anlatan belgeseller. OsmanX ile gerçek hikâyelerin izini sürün.', applicationName: name, openGraph: { type: 'website', locale: 'tr_TR', siteName: name, title: 'OsmanX | Gerçek Hikâyelerin İzinde', description: 'Gerçek olaylar. Bilinmeyen hikâyeler. OsmanX belgeselleri.' }, twitter: { card: 'summary_large_image', title: 'OsmanX | Gerçek Hikâyelerin İzinde' }, robots: { index: true, follow: true } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="tr"><body><Header />{children}<footer className="footer"><div className="footer-brand">OSMAN<span>X</span></div><p>Gerçek hikâyelerin izinde.</p><span>© {new Date().getFullYear()} OsmanX. Tüm hakları saklıdır.</span></footer></body></html>; }
