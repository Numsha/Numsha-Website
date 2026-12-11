import settings from '../../content/settings.json';
import branchFile from '../../content/branches.json';

const mods = import.meta.glob('../../content/collections/*.md', { eager: true });

export const collections = Object.entries(mods)
  .map(([path, m]) => {
    const fm = m.frontmatter || {};
    const date = fm.date ? new Date(fm.date) : new Date(0);
    return {
      slug: path.split('/').pop().replace(/\.md$/, ''),
      title: fm.title || 'ไม่มีชื่อ',
      published: fm.published !== false,
      cover: fm.cover || '',
      images: (fm.images || []).filter(Boolean),
      summary: fm.summary || '',
      date,
      Content: m.Content,
    };
  })
  .filter((c) => c.published)
  .sort((a, b) => b.date - a.date);

export const REGIONS = [
  'กรุงเทพฯ และปริมณฑล',
  'ภาคกลาง',
  'ภาคตะวันออก',
  'ภาคเหนือ',
  'ภาคอีสาน',
  'ภาคใต้',
];

export const branches = (branchFile.branches || []).filter((b) => b && b.name);

export const regionsInUse = REGIONS.filter((r) => branches.some((b) => b.region === r));

export const thaiMonth = (d) =>
  d.toLocaleDateString('th-TH', { year: 'numeric', month: 'long' });

export const contacts = [
  { key: 'line', label: 'LINE', href: settings.line_url, text: settings.line_id || 'แชทกับเราทาง LINE OA' },
  { key: 'facebook', label: 'Facebook', href: settings.facebook, text: 'Numshabrand' },
  { key: 'instagram', label: 'Instagram', href: settings.instagram, text: '@numsha_brand' },
  { key: 'tiktok', label: 'TikTok', href: settings.tiktok, text: 'TikTok' },
  { key: 'shopee', label: 'Shopee', href: settings.shopee, text: 'ร้านบน Shopee' },
  { key: 'phone', label: 'โทร', href: settings.phone ? `tel:${settings.phone.replace(/[^0-9+]/g, '')}` : '', text: settings.phone },
  { key: 'email', label: 'อีเมล', href: settings.email ? `mailto:${settings.email}` : '', text: settings.email },
].filter((c) => c.href);

export { settings };
