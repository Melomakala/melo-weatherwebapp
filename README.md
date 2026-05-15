# Real-Time Weather Dashboard (Node.js & OpenWeather API)

![Portfolio Ready](https://img.shields.io/badge/Portfolio-Ready-brightgreen)
![Status](https://img.shields.io/badge/Status-Complete-blue)


![Weather App Preview](./screenshot/weather_app_preview.png)

แอปพลิเคชันแสดงข้อมูลสภาพอากาศที่ดึงข้อมูลมาจาก OpenWeatherMap API โดยเน้นการจัดการข้อมูลแบบ Asynchronous และการประมวลผลข้อมูลฝั่งเซิร์ฟเวอร์ก่อนแสดงผล

## ฟีเจอร์หลัก

- ค้นหาสภาพอากาศตามชื่อเมือง
- รองรับการดึงข้อมูลสภาพอากาศจากพิกัดตำแหน่งของผู้ใช้ (Geolocation)
- ระบบ Cache ข้อมูลเพื่อลดการเรียกใช้งาน API ซ้ำซ้อน (TTL 10 นาที)
- แสดงข้อมูลอุณหภูมิ, ความชื้น, ความเร็วลม และไอคอนสภาพอากาศ
- การจัดการรูปแบบวันที่และเวลาให้อ่านง่าย

## เทคโนโลยีที่ใช้

- Backend: Node.js (Express)
- View Engine: EJS
- API Client: Axios
- API Source: OpenWeatherMap API
- Styling: Vanilla CSS

## วิธีการติดตั้ง

1. สมัครรับ API Key จาก OpenWeatherMap
2. ติดตั้งโปรเจกต์:
    ```bash
    cd weatherAppbaby
    npm install
    ```
3. สร้างไฟล์ .env และกำหนดค่า API_KEY:
    ```env
    API_KEY=your_api_key
    ```
4. เริ่มต้นทำงาน:
    ```bash
    npm start
    ```

## รายละเอียดการพัฒนา
- การจัดการ Error เมื่อไม่พบข้อมูลหรือ API มีปัญหา
- การแปลงหน่วยข้อมูล เช่น ความเร็วลม และรูปแบบวันที่
- การเพิ่มประสิทธิภาพด้วยระบบ In-memory Cache
- โครงสร้างโค้ดแบบ MVC (Models, Controllers, Views)
