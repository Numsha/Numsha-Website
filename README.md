# NUMSHA Website

เว็บไซต์แบรนด์ NUMSHA: หน้าแรก (คอลเลกชันล่าสุด), คอลเลกชัน, สาขาพร้อมตัวกรองตามภาค และช่องทางติดต่อ
สร้างด้วย Astro, โฮสต์บน Cloudflare Pages และให้ทีมอัพเดตผ่าน Pages CMS

## ทีมอัพเดตเนื้อหาที่ไหน
เข้า https://app.pagescms.org แล้วล็อกอินด้วย GitHub จากนั้นเลือก Numsha / Numsha-website

- **คอลเลกชัน:** เพิ่ม แก้ หรือซ่อนคอลเลกชัน อัพรูปปกและรูปในคอลเลกชันได้ (คอลเลกชันที่วันที่ใหม่สุดจะขึ้นหน้าแรกเอง)
- **สาขา:** เพิ่มหรือแก้สาขา ชั้น เวลาเปิด–ปิด และลิงก์ Google Maps
- **ช่องทางติดต่อ:** LINE, Facebook, Instagram, TikTok, Shopee, โทร, อีเมล (ช่องที่เว้นว่างจะไม่แสดงบนเว็บ)

กด Save แล้วเว็บจะอัปเดตเองภายใน 1–2 นาที

## ตั้งค่า Cloudflare Pages (ทำครั้งเดียว)
- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`

## ไฟล์สำคัญ
- `content/collections/*.md` — คอลเลกชัน
- `content/branches.json` — สาขา
- `content/settings.json` — ช่องทางติดต่อ
- `public/uploads/` — รูปที่อัพผ่าน CMS
- `.pages.yml` — ตั้งค่าฟอร์มของ Pages CMS
- `astro.config.mjs` — เปลี่ยน `site` เป็นโดเมนจริงเมื่อพร้อม
