import { siteUrl, SITE_NAME, OG_DEFAULT } from './seo';
import { facts } from './site-facts';
import type { ContactInfo } from './contact-info';

// Dữ liệu có cấu trúc (JSON-LD, schema.org). Chỉ khai điều có thật trong hồ sơ nội dung: không đánh giá sao, không giá, không chứng nhận bịa.

export const orgId = () => siteUrl('/#organization');
export const websiteId = () => siteUrl('/#website');

const toE164 = (tel: string) => `+84${tel.replace(/\D/g, '').replace(/^0/, '')}`;

// Tọa độ nhà máy lấy từ chính liên kết bản đồ trong hồ sơ (!3d = vĩ độ, !2d = kinh độ), nên không lệch khi đổi bản đồ.
function geo() {
  const lat = Number(/!3d(-?\d+(?:\.\d+)?)/.exec(facts.mapEmbed)?.[1]);
  const lng = Number(/!2d(-?\d+(?:\.\d+)?)/.exec(facts.mapEmbed)?.[1]);
  return Number.isFinite(lat) && Number.isFinite(lng) ? { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } : undefined;
}

const logo = { '@type': 'ImageObject', '@id': siteUrl('/#logo'), url: siteUrl('/images/thanh-loi-logo.png'), width: 125, height: 122, caption: SITE_NAME };

/** Tổ chức kiêm cơ sở sản xuất (LocalBusiness) và website. Gắn ở layout công khai nên mọi trang đều có. */
export function siteGraph(info: ContactInfo) {
  const custom = info.address !== facts.address;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': orgId(),
        name: SITE_NAME,
        legalName: facts.legalName,
        alternateName: ['Thanh Loi Composite'],
        url: siteUrl('/'),
        logo,
        image: [siteUrl(OG_DEFAULT.url)],
        description: 'Công ty sản xuất bể biogas, bể phốt, bể xử lý nước thải, bể cá Koi và thủy sản, bồn chứa hóa chất, thùng chở hải sản và sản phẩm composite FRP theo yêu cầu, giao hàng và lắp đặt toàn quốc.',
        foundingDate: String(facts.founded),
        taxID: facts.taxCode,
        email: info.email,
        telephone: info.hotlines.map(line => toE164(line.tel)),
        contactPoint: info.hotlines.map(line => ({ '@type': 'ContactPoint', telephone: toE164(line.tel), contactType: 'sales', areaServed: 'VN', availableLanguage: ['vi'] })),
        address: { '@type': 'PostalAddress', streetAddress: custom ? info.address : 'Khu Tiên Sơn, xã Tiên Lương', addressRegion: 'Phú Thọ', addressCountry: 'VN' },
        geo: geo(),
        areaServed: { '@type': 'Country', name: 'Việt Nam' },
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:30', closes: '17:30' }],
        knowsAbout: ['Composite FRP', 'Bể biogas', 'Bể phốt tự hoại', 'Xử lý nước thải', 'Bể nuôi thủy sản', 'Bồn chứa hóa chất'],
        sameAs: [facts.facebook, facts.tiktok, `https://zalo.me/${info.zalo}`],
      },
      { '@type': 'WebSite', '@id': websiteId(), url: siteUrl('/'), name: SITE_NAME, inLanguage: 'vi-VN', publisher: { '@id': orgId() } },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[], path?: string) {
  return {
    '@type': 'BreadcrumbList',
    ...(path ? { '@id': `${siteUrl(path)}#breadcrumb` } : {}),
    itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: siteUrl(crumb.path) })),
  };
}

type PageSchema = {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage';
  crumbs?: Crumb[];
  image?: string;
  /** Các thực thể phụ của trang (Product, ItemList, Question...). */
  extra?: unknown[];
};

/** Nút trang: WebPage (hoặc loại con) gắn vào website và tổ chức, kèm breadcrumb và thực thể phụ. */
export function pageGraph({ path, name, description, type = 'WebPage', crumbs, image, extra = [] }: PageSchema) {
  const url = siteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type, '@id': `${url}#webpage`, url, name, description, inLanguage: 'vi-VN',
        isPartOf: { '@id': websiteId() }, about: { '@id': orgId() },
        ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: siteUrl(image) } } : {}),
        ...(crumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      },
      ...(crumbs ? [breadcrumbSchema(crumbs, path)] : []),
      ...extra,
    ],
  };
}

/** Danh sách có thứ tự (nhóm sản phẩm, bài viết) để công cụ tìm kiếm hiểu trang danh mục. */
export function itemListSchema(items: { name: string; path: string }[]) {
  return { '@type': 'ItemList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: siteUrl(item.path) })) };
}
