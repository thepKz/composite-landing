import { catalogue } from '@/lib/catalogue';
import { isDemoMode } from '@/lib/demo-mode';
import type { MetadataRoute } from 'next';
import { db } from '@/lib/db';
import { siteUrl } from '@/lib/seo';
import { postPath } from '@/lib/post-path';
import { productPhotos } from '@/lib/product-photos';

export const dynamic = 'force-dynamic';

const pages = ['/', '/san-pham', '/gioi-thieu', '/du-an', '/huong-dan-dat-hang', '/san-pham/be-phot-va-xu-ly-nuoc-thai', '/tin-tuc', '/lien-he', '/hoi-dap', '/chinh-sach-bao-hanh', '/chinh-sach-bao-mat'];

type Row = { slug: string; kind?: string; updated_at: Date; cover_id: string | null };
const latest = (rows: Row[]) => rows.reduce<Date | undefined>((max, row) => { const at = new Date(row.updated_at); return !max || at > max ? at : max; }, undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPhoto = (slug: string) => productPhotos[slug]?.slice(0, 3).map(photo => siteUrl(photo.src)) ?? [];
  if (isDemoMode()) return [...pages.map(path => ({ url: siteUrl(path) })), ...catalogue.map(p => ({ url: siteUrl(`/san-pham/${p.slug}`), images: staticPhoto(p.slug) }))];

  const [products, posts] = await Promise.all([
    db.query<Row>('SELECT slug,updated_at,cover_id FROM products WHERE is_published=true ORDER BY sort_order,name'),
    db.query<Row>("SELECT slug,kind,updated_at,cover_id FROM posts WHERE status='published' AND published_at<=now() ORDER BY published_at DESC"),
  ]);
  // Ngày sửa của trang danh sách là ngày sửa gần nhất của nội dung nó liệt kê: tín hiệu thật, không phải ngày giờ lúc tạo sơ đồ.
  const modified: Record<string, Date | undefined> = {
    '/': latest([...products.rows, ...posts.rows]),
    '/san-pham': latest(products.rows),
    '/tin-tuc': latest(posts.rows),
    '/du-an': latest(posts.rows.filter(row => row.kind === 'project')),
  };
  return [
    ...pages.map(path => ({ url: siteUrl(path), ...(modified[path] ? { lastModified: modified[path] } : {}) })),
    ...products.rows.map(p => ({ url: siteUrl(`/san-pham/${p.slug}`), lastModified: new Date(p.updated_at), images: p.cover_id ? [siteUrl(`/api/media/${p.cover_id}`)] : staticPhoto(p.slug) })),
    ...posts.rows.map(p => ({ url: siteUrl(postPath({ slug: p.slug, kind: p.kind ?? 'article' })), lastModified: new Date(p.updated_at), ...(p.cover_id ? { images: [siteUrl(`/api/media/${p.cover_id}`)] } : {}) })),
  ];
}
