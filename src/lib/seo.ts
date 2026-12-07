import type { Metadata } from 'next';
import { facts } from './site-facts';

export function siteUrl(path = '/') {
  return new URL(path, process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')).toString();
}

export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export const SITE_NAME = facts.shortName;

// Ảnh chia sẻ mặc định 1200x630 (tạo bằng sharp từ ảnh công trình thật + logo). Trang nào có ảnh riêng thì truyền `image`.
export const OG_DEFAULT = {
  url: '/images/og/thanh-loi-composite-og.jpg',
  width: 1200,
  height: 630,
  alt: 'Thành Lợi Composite: bể composite FRP, bể biogas, bể phốt, bể thủy sản, bồn hóa chất',
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

export type PageMeta = {
  /** Tiêu đề riêng của trang. Mẫu "%s | Thành Lợi Composite" ở layout gốc tự nối thêm tên thương hiệu. */
  title: string;
  description: string;
  /** Đường dẫn tuyệt đối trong site, bắt đầu bằng "/". Dùng cho canonical và og:url. */
  path: string;
  /** Tiêu đề đã có thương hiệu: không nối mẫu nữa. */
  absoluteTitle?: boolean;
  image?: OgImage;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** Khóa Open Graph bổ sung, ví dụ section, publishedTime với bài viết. */
  openGraph?: Record<string, unknown>;
};

/**
 * Metadata đầy đủ và nhất quán cho một trang: title, description, canonical, Open Graph, Twitter Card.
 * Next gộp `openGraph` theo kiểu ghi đè từng khóa, nên mỗi trang phải tự khai đủ locale, siteName, url, images
 * thay vì trông chờ layout gốc.
 */
export function pageMetadata({ title, description, path, absoluteTitle, image, type = 'website', noindex, openGraph }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const picture = image ?? OG_DEFAULT;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: 'vi_VN', siteName: SITE_NAME, title: fullTitle, description, url: path, images: [picture], ...openGraph } as Metadata['openGraph'],
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [picture.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
