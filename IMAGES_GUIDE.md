# 📸 วิธีใส่รูปภาพ (สำหรับรูป 200+ รูป)

> ### 🔧 หลังวางรูปเสร็จ ให้ดับเบิลคลิก `FIX-IMAGES.bat` 1 ครั้ง
> สคริปต์นี้ทำ 2 อย่างในคลิกเดียว:
> 1. ย้ายโลโก้/รูปโปรไฟล์/เกียรติบัตร จาก works/about ไปโฟลเดอร์ที่ถูกต้อง
> 2. เปลี่ยนชื่อไฟล์รูปทุกอันให้ปลอดภัย (ตัด " # เว้นวรรค ภาษาไทย ที่ทำ error)
>
> ใช้ PowerShell (มีในทุกเครื่อง Windows) ไม่ต้องลง Python
> ถ้าดับเบิลคลิกแล้วหน้าต่างเด้งหาย เปิด PowerShell ในโฟลเดอร์ portfolio แล้วพิมพ์:
> powershell -ExecutionPolicy Bypass -File FIX-IMAGES.ps1
>
> เสร็จแล้ว restart dev server (Ctrl+C แล้ว npm run dev) — รูปจะขึ้นครบ

ระบบ **"วางไฟล์แล้วรูปขึ้นเอง"** — ไม่ต้องแก้โค้ด ไม่ต้องเปลี่ยนชื่อไฟล์
มี 2 ที่เก็บรูป แยกกันชัดเจน:

```
src/assets/
├── covers/        ← รูปปก (โชว์ในหน้า Home + Works) — 1 รูปต่อผลงาน
└── works/         ← รูปประกอบในหน้า detail ของแต่ละผลงาน
    ├── dine/
    ├── lostory/
    └── ... (ครบ 20 งาน)
```

## 1) รูปปก (Cover) — โชว์หน้า Home + Works

วางใน `src/assets/covers/` **โฟลเดอร์เดียว** ตั้งชื่อไฟล์ให้ตรงกับ id ผลงาน
(นามสกุลอะไรก็ได้ .jpg .png .webp):

```
src/assets/covers/
├── dine.jpg
├── lostory.jpg
├── korat-future-life.jpg
├── stardust-startup.jpg
└── ... (20 รูป)
```

> ⚠️ ชื่อไฟล์ต้องตรงกับ id ผลงาน (ดูรายชื่อ id ทั้งหมดด้านล่าง)

## 2) รูปในหน้า detail — วางในโฟลเดอร์ของแต่ละงาน

วางใน `src/assets/works/<ชื่องาน>/` **ชื่อไฟล์อะไรก็ได้**
รูปจะเรียงตามชื่อไฟล์ → รูปแรกเป็น hero ที่เหลือเป็นแกลเลอรี

```
src/assets/works/dine/
├── 01-hero.jpg          ← รูปหัวเรื่อง (ถ้าไม่ตั้งชื่อ hero ระบบเอารูปแรกให้เอง)
├── 02-ui.jpg
├── 03-ui.jpg
└── ...
```

**จัดรูปเข้า section เจาะจง** (ไม่บังคับ) — ใส่คำในชื่อไฟล์:
| คำในชื่อไฟล์ | ไปอยู่ |
|---|---|
| `hero` | ส่วนหัว |
| `research` หรือ `journey` | หัวข้อ Research |
| `solution` หรือ `flow` | หัวข้อ Solution |
| อื่นๆ | แกลเลอรี |

## 3) รูปโปรไฟล์ + เกียรติบัตร (หน้า About)

- **โปรไฟล์:** วาง `src/assets/works/about/photo.jpg`
- **เกียรติบัตร:** วางใน `src/assets/works/certificates/` (cert-1.jpg ...)
- แล้วบอกผม เดี๋ยวช่วยต่อสายให้ (หรือแก้ `src/data/about.js`)

---

## รายชื่อ id ผลงานทั้ง 20 งาน (ใช้ตั้งชื่อรูปปก)

**UX/UI:** dine · lostory · korat-future-life · stardust-startup · zaowaste · nong-inn

**Creative Media:** the-last-warning · stardust-wish · stardust-game ·
34th-stage-play · 35th-stage-play · dc-hackathon · dsa-video-series ·
sut-survival-guide · sut-smart-youth · medical-simulation · educational-motion ·
transmedia · floral-teller · punrak

---

## สรุปสั้นๆ
1. รูปปก → `covers/<id>.jpg` (1 รูป/งาน, ชื่อตรง id)
2. รูป detail → `works/<id>/` (กี่รูปก็ได้ ชื่ออะไรก็ได้)
3. เปิดเว็บ → เสร็จ 🎉

---

## ⚠️ รูปไม่ขึ้น? แก้แบบนี้

**สาเหตุที่พบบ่อยสุด: ต้อง restart dev server**

ระบบสแกนโฟลเดอร์รูปตอน server เริ่มทำงาน ถ้าเพิ่งเอารูปมาวางครั้งแรก ให้:
1. กด `Ctrl + C` ที่ terminal เพื่อหยุด server
2. รัน `npm run dev` ใหม่
3. รีเฟรชหน้าเว็บ (`Ctrl + Shift + R`)

**ยังไม่ขึ้นอีก? เช็ก 3 อย่างนี้:**
- ชื่อโฟลเดอร์ต้องตรงกับ id ผลงานเป๊ะ (เช่น `korat-future-life` ไม่ใช่ `korat`)
- รูปปกชื่อไฟล์ต้อง = id (เช่น `covers/dine.png`)
- นามสกุลไฟล์รองรับ: .png .jpg .jpeg .webp .gif .svg (ตัวเล็กหรือใหญ่ก็ได้)

## ⛔ อักขระต้องห้ามในชื่อไฟล์

ชื่อไฟล์รูป **ห้ามมี 2 ตัวนี้เด็ดขาด** เพราะทำให้ระบบ build พัง:
- เครื่องหมายคำพูด: `"` `"` `"`
- เครื่องหมายชาร์ป (hashtag): `#`

อักขระอื่นใช้ได้หมด — ภาษาไทย เว้นวรรค วงเล็บ `()` ตัวเลข ขีดกลาง ทั้งหมดโอเค
แต่ถ้าให้ดีที่สุด **ตั้งชื่อสั้นๆ เป็นอังกฤษ + ตัวเลข** เช่น `01-hero.png`, `02-scene.png`
จะปลอดภัยและจัดลำดับง่ายที่สุด (ผู้ชมเว็บไม่เห็นชื่อไฟล์อยู่แล้ว เห็นแค่ภาพ)

> ตัวอย่างชื่อที่พัง: `02-กอง "ทวง...ไร้สี" #ภาพยนตร์สั้น (2).png`
> แก้เป็น: `02-transmedia-bts.png` หรือ `02-กอง-ภาพยนตร์สั้น (2).png` (เอา " และ # ออก)

---

## 🖼️ รูปโปรไฟล์ + โลโก้โปรแกรม + เกียรติบัตร (หน้า About)

ตอนนี้แยกเป็น 3 โฟลเดอร์ใหม่ ใน `src/assets/`:

### รูปโปรไฟล์
วางรูปตัวเอง 1 รูปใน `src/assets/profile/` (ชื่ออะไรก็ได้) → ขึ้นในหน้า About อัตโนมัติ

### โลโก้โปรแกรม (Tools)
วางไฟล์โลโก้ใน `src/assets/tools/` ตั้งชื่อตามนี้ (ตัวเล็ก):
`figma.png`, `photoshop.png`, `illustrator.png`, `after-effects.png`,
`premiere.png`, `glide.png`, `blender.png`, `js.png`
→ จะแสดงรูปโลโก้แทนตัวอักษรย่อ (ถ้าไม่มีไฟล์ไหน จะโชว์ตัวย่อ เช่น Ps, Ai)

### เกียรติบัตร (Certificates)
วางไฟล์ใน `src/assets/certificates/` ตั้งชื่อ `01.png`, `02.png` ... เรียงลำดับ

> **ถ้าคุณวางรูปพวกนี้ไว้ใน `works/about/` หรือ `works/certificates/` อยู่แล้ว**
> ให้ดับเบิลคลิก `organize-about.bat` มันจะย้ายไปโฟลเดอร์ที่ถูกต้อง +
> ตั้งชื่อโลโก้ให้อัตโนมัติ (เดาจากชื่อไฟล์ เช่น "Photoshop logo" → photoshop.png)
