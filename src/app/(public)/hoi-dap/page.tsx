import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';
import JsonLd from '@/components/json-ld';
import { ArrowUpRight, Phone } from 'lucide-react';
import { FlowSection, Pattern, Stack } from '@/components/decor';
import PhotoFrame from '@/components/pages/photo-frame';
import FlowHero from '@/components/pages/flow-hero';
import FlowCta from '@/components/pages/flow-cta';
import Reveal from '@/components/pages/reveal';
import FaqList from '@/components/pages/faq-list';
import { faqs } from '@/lib/site-facts';
import { photos } from '@/lib/product-photos';
import { contact } from '@/lib/content';
import { jsonLd } from '@/lib/seo';
import '@/components/pages/pages.css';
import '@/components/pages/pages-v4.css';
import '../secondary-pages.css';
import '@/components/pages/pages-v5.css';

const seoTitle = "Hỏi đáp về bể composite FRP";
const seoDescription = "Câu hỏi thường gặp khi mua bể composite FRP: độ bền, độ dày, sửa chữa, lắp đặt vùng đất trũng, thời gian báo giá và giao hàng.";
export const metadata = pageMetadata({ title: seoTitle, description: seoDescription, path: "/hoi-dap" });
const seoSchema = pageGraph({ path: "/hoi-dap", name: seoTitle, description: seoDescription, type: "WebPage", crumbs: [{name:"Trang chủ",path:"/"}, { name: "Hỏi đáp", path: "/hoi-dap" }] });

export default async function FaqPage() {
  const hotline = (await contact()).hotlines[0];
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };
  const photo = photos.lidded;
  return <main id="main" className="public-page tp tp-faq-page tp4">
    <JsonLd data={seoSchema} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}/>
    <Reveal/>
    <FlowHero tone="forest" crumbs={[{ label: 'Trang chủ', href: '/' }, { label: 'Hỏi đáp' }]}
      title="Những câu khách hàng hỏi trước khi chọn bể"
      lead="Năm câu hỏi về độ bền, độ dày, sửa chữa, lắp đặt và giao hàng."
      visual={<Stack pattern={{ kind: 'ripple', blend: 'screen', opacity: 0.55 }} floatAt="br">
        <PhotoFrame photo={photo} ratio={4 / 3} sizes="(min-width: 1000px) 480px, 92vw" priority/>
      </Stack>}/>
    <FlowSection tone="light" top="dome" className="tp4-faq-page-body" decor={<Pattern kind="paper" fade="both" opacity={0.85}/>}>
      <div className="tp4-faq-layout">
        <div className="tp-rv"><FaqList items={faqs} name="hoi-dap"/></div>
        <aside className="tp4-faq-aside tp-rv" style={{ ['--i' as string]: 1 }}>
          <h2>Cần tư vấn thêm</h2>
          <p>Gọi hotline hoặc gửi nhu cầu. Thành Lợi báo giá trong 15 – 60 phút kể từ khi nhận đủ thông tin.</p>
          <a className="tp-btn tp-btn-cta" href={`tel:${hotline.tel}`}><Phone size={18} aria-hidden="true"/>{hotline.display}</a>
          <Link className="tp-text-link" href="/huong-dan-dat-hang">Xem hướng dẫn đặt hàng <ArrowUpRight size={18} aria-hidden="true"/></Link>
        </aside>
      </div>
    </FlowSection>
    <FlowCta/>
  </main>;
}
