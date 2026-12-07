import { products, contact } from '@/lib/content';
import { siteUrl } from '@/lib/seo';
import { facts, faqs, metrics } from '@/lib/site-facts';

export const dynamic = 'force-dynamic';

// Tóm tắt dạng văn bản cho công cụ trả lời AI (llms.txt). Mọi dữ kiện lấy từ site-facts và danh mục sản phẩm đang đăng.
export async function GET() {
  const [items, info] = await Promise.all([products(), contact()]);
  const lines = [
    `# ${facts.shortName}`,
    '',
    `> ${facts.legalName} sản xuất bể biogas, bể phốt, bể xử lý nước thải, bể cá Koi và thủy sản, bồn chứa hóa chất, thùng chở hải sản, thùng rác và sản phẩm composite FRP theo yêu cầu. Nhà máy tại ${facts.address}. Hoạt động từ năm ${facts.founded}, giao hàng và lắp đặt toàn quốc.`,
    '',
    '## Thông tin liên hệ',
    `- Hotline và Zalo: ${info.hotlines.map(line => line.display).join(', ')}`,
    `- Email: ${info.email}`,
    `- Địa chỉ nhà máy: ${info.address}`,
    `- Giờ làm việc: ${info.hours}`,
    `- Mã số thuế: ${facts.taxCode}`,
    `- Website: ${siteUrl('/')}`,
    '',
    '## Sản phẩm',
    ...items.map(item => `- [${item.name}](${siteUrl(`/san-pham/${item.slug}`)}): ${item.description}`),
    '',
    '## Trang chính',
    `- [Giới thiệu](${siteUrl('/gioi-thieu')}): nhà máy, quy trình kiểm định, giá trị doanh nghiệp`,
    `- [Dự án](${siteUrl('/du-an')}): công trình đã thực hiện`,
    `- [Hướng dẫn đặt hàng](${siteUrl('/huong-dan-dat-hang')}): quy trình năm bước, thông tin cần cung cấp`,
    `- [Hỏi đáp](${siteUrl('/hoi-dap')}): câu hỏi thường gặp khi mua bể composite`,
    `- [Chính sách bảo hành](${siteUrl('/chinh-sach-bao-hanh')})`,
    `- [Tin tức và kiến thức](${siteUrl('/tin-tuc')})`,
    `- [Liên hệ và báo giá](${siteUrl('/lien-he')})`,
    '',
    '## Số liệu',
    ...metrics.map(metric => `- ${metric.value} ${metric.unit}: ${metric.label}`),
    '',
    '## Hỏi đáp nhanh',
    ...faqs.flatMap(item => [`**${item.q}**`, item.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } });
}
