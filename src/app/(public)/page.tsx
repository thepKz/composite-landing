import { isDemoMode } from '@/lib/demo-mode';
import InquiryForm from '@/components/inquiry-form';
import ArticleReveal from '@/components/article/reveal';
import HeroSlider from '@/components/home/hero-slider';
import MetricsStrip from '@/components/home/metrics-strip';
import { AboutSection, FaqSection, NewsSection, PhotoBand, ProcessSection, ProductsSection, QuoteSection, WhySection } from '@/components/home/sections';
import { metrics } from '@/lib/site-facts';
import { productGroups } from '@/lib/product-groups';
import { contact, products, publishedPosts } from '@/lib/content';
import { OG_DEFAULT, pageMetadata } from '@/lib/seo';
import { itemListSchema, pageGraph } from '@/lib/schema';
import JsonLd from '@/components/json-ld';
import './home.css';

const title = 'Thành Lợi Composite | Bể biogas, bể phốt, bể composite FRP';
const description = 'Sản xuất bể biogas, bể phốt, bể cá Koi, bồn hóa chất, thùng composite FRP tại Phú Thọ từ 2010. Giao lắp toàn quốc, báo giá trong 15 – 60 phút.';
export const metadata = pageMetadata({ title, description, path: '/', absoluteTitle: true });

// Nhịp nền: tối (banner) rồi sáng (giới thiệu, sản phẩm, dải ảnh) rồi tối (lý do, quy trình) rồi sáng (hỏi đáp, báo giá, tin tức) rồi tối (chân trang). Thứ tự theo người mua: bán gì, sản phẩm, vì sao tin, cách đặt, hỏi đáp, báo giá, rồi mới tới tin tức.
// Mối nối: cung, vòm, sóng, mờ dần. Không khối nào có mép ngang thẳng giữa hai màu.
export default async function Home() {
  const [items, posts, info] = await Promise.all([products(), publishedPosts(3), contact()]);
  const groups = productGroups(items);
  return <main id="main" className="public-page home-page">
    <JsonLd data={pageGraph({ path: '/', name: title, description, image: OG_DEFAULT.url, extra: [itemListSchema(groups.map(group => ({ name: group.name, path: `/san-pham/${group.slug}` })))] })} />
    <ArticleReveal />
    <HeroSlider hotline={info.hotlines[0]} />
    <AboutSection address={info.address} metricsSlot={<MetricsStrip items={metrics} />} />
    <ProductsSection groups={groups}><PhotoBand /></ProductsSection>
    <WhySection />
    <ProcessSection />
    <FaqSection hotline={info.hotlines[0]} />
    <QuoteSection form={<InquiryForm demo={isDemoMode()} hours={info.hours} hotlineTel={info.hotlines[0].tel} />} />
    <NewsSection posts={posts} />
  </main>;
}
