# Deep Research Notes (Personal Web Blog)

บล็อกส่วนตัวที่สร้างด้วย **Astro + Markdown** สำหรับเก็บรวบรวมและอ่านรายงานจาก **Gemini Deep Research**

## วิธีเปิดใช้งานในเครื่อง

เปิด Terminal ในโฟลเดอร์นี้ แล้วรันคำสั่ง:

```powershell
npm.cmd run dev
```

*(หรือ `npm run dev` หากระบบอนุญาตให้รันสคริปต์ PowerShell)*

จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:4321`

## วิธีเพิ่มบทความจาก Gemini Deep Research

### แบบที่ 1: รายงานข้อความ (Markdown)
1. สร้างไฟล์ `.md` ใหม่ใน `src/content/posts/`
2. ใส่ Frontmatter ด้านบนของไฟล์:
   ```markdown
   ---
   title: "ชื่อบทความ"
   description: "คำอธิบายสั้นๆ"
   date: 2026-12-08
   tags: ["tag1", "tag2"]
   source: "Gemini Deep Research"
   ---
   ```
3. วางเนื้อหา Markdown ที่ Copy มาจาก Deep Research ต่อท้ายแล้วบันทึกไฟล์ เว็บจะอัปเดตให้อัตโนมัติ

### แบบที่ 2: หน้าเว็บ Interactive ที่มีกราฟ (HTML จาก Gemini Web page)
1. นำไฟล์ `.html` มาวางในโฟลเดอร์ `public/reports/` (เช่น `public/reports/my-report.html`)
2. สร้างไฟล์ `.md` ใน `src/content/posts/` แล้วเพิ่ม `embedHtml`:
   ```markdown
   ---
   title: "ชื่อรายงาน Interactive"
   description: "คำอธิบายสั้นๆ"
   date: 2026-12-08
   tags: ["durian", "interactive"]
   source: "Gemini Deep Research"
   embedHtml: "/reports/my-report.html"
   ---
   ```

## วิธีทดสอบ Build ก่อนนำขึ้นออนไลน์

```powershell
npm.cmd run build
```

ผลลัพธ์จะถูกสร้างเป็น Static HTML ในโฟลเดอร์ `dist/` ซึ่งสามารถนำไปโฮสต์ฟรีบน **Vercel**, **Cloudflare Pages**, หรือ **GitHub Pages** ได้ทันที
