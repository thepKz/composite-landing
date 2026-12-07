import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

// Chặn khu quản trị và API quản trị. /api/media vẫn mở để công cụ tìm kiếm đọc được ảnh sản phẩm và ảnh bài viết.
const blocked = ['/admin', '/api/admin', '/api/auth', '/api/inquiries'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: blocked },
      // Cho phép rõ ràng các trình thu thập của công cụ trả lời AI để tên và sản phẩm xuất hiện trong câu trả lời.
      { userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'], allow: '/', disallow: blocked },
    ],
    sitemap: siteUrl('/sitemap.xml'),
    host: siteUrl('/').replace(/\/$/, ''),
  };
}
