# Project Game Kind By Path

## โครงสร้าง

- `index.html`: หน้าเดียว มีเฉพาะ `<div id="game"></div>`
- `assets/css`: stylesheet หลักและ CSS แยกตามฉาก
- `assets/js`: scene manager, state, asset loader, fullscreen และ scene modules
- `assets/images`: รูปและตัวละครทั้งหมด

## การรัน

เปิดผ่าน Local Server เช่น VS Code Live Server หรือ `python -m http.server` แล้วเข้า `http://localhost:8000`

## การส่งออกข้อมูล

`assets/js/core/save.js` สร้างไฟล์ CSV แบบรองรับ Excel ผ่าน `savePlayer()` และ `saveGame(data)`
