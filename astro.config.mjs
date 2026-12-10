import { defineConfig } from 'astro/config';

// เปลี่ยนเป็นโดเมนจริงเมื่อพร้อม เช่น https://www.numsha.com
export default defineConfig({
  site: 'https://numsha-website.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
