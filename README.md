# Project Structure, Routing และ Swagger 24/11/2026
สร้าง REST API จัดการ users and products และคำนวณยอดตะกร้า ใช้ Express 5, PostgreSQL และ Swagger (swagger-jsdoc)


## Node.js 20.6 ขึ้นไป
## Docker

1) pull ลงเครื่องเสร็จ  
2) ติดตั้ง package โดย npm install
3) แล้วก็ config ไฟล์ .env อิงค์ตาม docker-compose.yml / .env.example
4) เปิดฐานข้อมูล docker compose up -d
5) แล้วก็ทำการ insert data จาก folder database ได้เลย
ุ6) npm run dev  

## /api-docs สำหรับเปิด document ของ api ทุกเส้นในโปรเจค 