# Project Structure, Routing และ Swagger 24/11/2026
สร้าง REST API จัดการ users and products ด้วย express แล้วก็เขียน API-Doc ด้วย swagger-jsdoc

> ตอนนี้ข้อมูลเก็บใน Ram ยังเป็น mock data ถ้า restart server ข้อมลหาย ในกรณีที่ ใช้ post สร้าง users หรือ products เพิ่ม

## Node.js 20.6 ขึ้นไป

1) pull ลงเครื่องเสร็จ  
2) ติดตั้ง package แล้วก็ทำการ npm i
3) แล้วก็ config ไฟล์ .env เป็น PORT=3000
4) npm run dev

## /api-docs สำหรับเปิด document ของ api ทุกเส้นในโปรเจค 