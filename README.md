# PanClip 0.1.0 — Local prototype

ติดตั้ง: เปิด chrome://extensions เปิด Developer mode เลือก Load unpacked แล้วเลือก C:\code\Kvid\PanClip คลิกไอคอนส่วนขยายเพื่อเปิด Side Panel

ใช้ได้: โปรเจกต์ ข้อมูลสินค้า บันทึกข้อความอัตโนมัติ แม่แบบ Storyboard แก้ไข เก็บ/คืนเวอร์ชัน ทำสำเนา ลบ และส่งออก Markdown

สถานะ DEV: foundation และ local text workflow ได้ลงมือสร้างแล้ว มีต้นแบบ UI workspace พร้อม live preview และ sidebar ใช้งานได้ ยังไม่ผ่านการตรวจรับบน Chrome จริง ไม่ใช่ release 1.0

งานค้าง: รูปอ้างอิง ไอคอนแบรนด์ provider/API และ backend งานคิว AI การทดสอบ Chrome/accessibility และ Store release ไม่มี AI generation ในรุ่นนี้ แม่แบบเป็นการจัดเรียงข้อมูลที่กรอกเท่านั้น

ข้อมูลอยู่ใน chrome.storage.local ภายใต้ key panclip schema 1 ไม่ส่งเครือข่าย ใช้ permission storage และ sidePanel เท่านั้น ไม่มีขั้นตอน build หรือ dependency

Acceptance manual: สร้างสองโปรเจกต์ สลับ/เปิดใหม่แล้วข้อมูลยังอยู่ แก้สคริปต์ เก็บเวอร์ชันและคืน ทำสำเนา ส่งออกภาษาไทย ลบหนึ่งโปรเจกต์โดยอีกโปรเจกต์ยังอยู่ ลบข้อมูลทั้งหมด
