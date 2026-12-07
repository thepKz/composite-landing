import { jsonLd } from '@/lib/seo';

/** Thẻ JSON-LD. Chuỗi được thoát dấu "<" nên nội dung từ cơ sở dữ liệu không thoát được thẻ script. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
