import { siteUrl, SITE_NAME, OG_DEFAULT } from '@/lib/seo';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './motion.css';

const font=localFont({src:[{path:'../../public/fonts/BeVietnamPro-Regular.ttf',weight:'400'},{path:'../../public/fonts/BeVietnamPro-Medium.ttf',weight:'500'},{path:'../../public/fonts/BeVietnamPro-Bold.ttf',weight:'700'}],variable:'--font-brand',display:'swap'});

const description = 'Bể biogas, bể phốt, bể xử lý nước thải và bồn bể composite theo nhu cầu. Khám phá sản phẩm và gửi yêu cầu tư vấn.';
// Mã xác minh Search Console / Bing Webmaster đặt qua biến môi trường, không ghi cứng vào mã nguồn.
const verification = { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'Thành Lợi Composite | Bể biogas, bể phốt, bể composite FRP', template: `%s | ${SITE_NAME}` },
  description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: siteUrl('/') }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Sản xuất composite FRP',
  formatDetection: { telephone: true, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', locale: 'vi_VN', siteName: SITE_NAME, title: 'Thành Lợi Composite | Bể biogas, bể phốt, bể composite FRP', description, images: [OG_DEFAULT] },
  twitter: { card: 'summary_large_image', title: 'Thành Lợi Composite | Bể biogas, bể phốt, bể composite FRP', description, images: [OG_DEFAULT.url] },
  verification,
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#103b50' };

export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="vi" className={font.variable} data-scroll-behavior="smooth"><body>{children}</body></html>;}
