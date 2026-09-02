# 🚀 วิธีเอาเว็บขึ้นออนไลน์ (ให้คนเข้าผ่าน URL ได้)

เว็บนี้เป็น React + Vite ซึ่ง deploy ขึ้นเว็บจริงได้ฟรี มี URL ให้คนทั่วโลกเข้าดูได้
แนะนำ 2 วิธี เลือกอันที่ถนัด

---

## ⭐ วิธีที่ 1: Netlify (ง่ายสุด — ลากไฟล์ทิ้ง ไม่ต้องใช้คำสั่ง)

### ขั้นที่ 1: Build เว็บให้เป็นไฟล์พร้อมใช้
เปิด terminal ในโฟลเดอร์โปรเจกต์ แล้วรัน:
```bash
npm install
npm run build
```
จะได้โฟลเดอร์ชื่อ `dist/` ออกมา (นี่คือเว็บฉบับพร้อม deploy)

### ขั้นที่ 2: อัปขึ้น Netlify
1. เข้า https://app.netlify.com/drop
2. **ลากโฟลเดอร์ `dist/` ทั้งโฟลเดอร์** ไปวางในหน้าเว็บนั้น
3. รอสักครู่ — ได้ URL ทันที เช่น `https://random-name-123.netlify.app`
4. อยากเปลี่ยนชื่อ URL: Site settings → Change site name → ตั้งเป็น `aekapon-portfolio` ก็จะได้ `https://aekapon-portfolio.netlify.app`

เสร็จแล้ว! ส่ง URL ให้ใครก็เข้าดูได้เลย

> อัปเดตเว็บทีหลัง: แก้โค้ด/เพิ่มรูป → `npm run build` ใหม่ → ลาก `dist/` ไปวางซ้ำ

---

## ⭐ วิธีที่ 2: Vercel (เชื่อมกับ GitHub — อัปเดตอัตโนมัติ)

เหมาะถ้าอยากให้เว็บอัปเดตเองทุกครั้งที่แก้โค้ด

### ขั้นที่ 1: เอาโค้ดขึ้น GitHub
1. สมัคร https://github.com (ถ้ายังไม่มี)
2. สร้าง repository ใหม่ (เช่นชื่อ `portfolio`)
3. อัปโหลดไฟล์โปรเจกต์ทั้งหมดขึ้นไป (ยกเว้นโฟลเดอร์ `node_modules` และ `dist`)

### ขั้นที่ 2: เชื่อม Vercel
1. เข้า https://vercel.com → Sign up ด้วย GitHub
2. Add New → Project → เลือก repo `portfolio`
3. Vercel จะตรวจเจอว่าเป็น Vite เอง กด **Deploy** ได้เลย
4. ได้ URL เช่น `https://portfolio-xxx.vercel.app`

ทีหลังแก้โค้ดแล้ว push ขึ้น GitHub → Vercel deploy ให้อัตโนมัติ

---

## 💡 อยากใช้โดเมนตัวเอง (เช่น aekapon.com)?

ทั้ง Netlify และ Vercel รองรับ custom domain:
1. ซื้อโดเมนจาก Namecheap / GoDaddy / Cloudflare (ปีละ ~300-500 บาท)
2. ในหน้า Netlify/Vercel → Domain settings → Add custom domain
3. ทำตามที่มันบอก (ตั้งค่า DNS) — เว็บจะเข้าผ่านโดเมนคุณได้

---

## ⚠️ ข้อควรรู้ก่อน deploy

- **ใส่รูปให้ครบก่อน build** — รูปที่อยู่ใน `src/assets/` จะถูกรวมเข้าไปใน `dist/` ตอน build
  (ถ้า build ก่อนใส่รูป เว็บออนไลน์จะเป็น placeholder)
- เว็บใช้ HashRouter (URL มี `#` เช่น `/#/works`) จึงทำงานได้เลยบนทุก host ไม่ต้องตั้งค่าเพิ่ม
- ไฟล์ `dist/` ห้ามแก้เอง — แก้ที่ source (`src/`) แล้ว build ใหม่เสมอ

---

พร้อม deploy เมื่อไหร่ ลองทำตามวิธีที่ 1 (Netlify drop) ก่อน เร็วสุดครับ
