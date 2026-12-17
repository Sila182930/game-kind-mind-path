# Project Game Kind By Path

## โครงสร้าง

- `index.html`: หน้าเดียว มีเฉพาะ `<div id="game"></div>`
- `assets/css`: stylesheet หลักและ CSS แยกตามฉาก
- `assets/js`: scene manager, state, asset loader, fullscreen และ scene modules
- `assets/images`: รูปและตัวละครทั้งหมด
- ฉากเริ่มต้น `00-login` เป็นหน้าเข้าสู่ระบบ และปุ่ม Login จะเข้าสู่ฉาก `01-start`
- หน้า `00-register` แยกเป็น scene/CSS ของตัวเองและไม่ผูกกับ state ของเกม หากเลิกใช้ ให้เอา route ของหน้านี้ออกจาก `sceneManager.js` และเอาลิงก์ Sign Up ออกจาก `00_login.js` ด้วย ส่วนฉากเกมอื่นไม่ต้องแก้

## การรัน

เปิดผ่าน Local Server เช่น VS Code Live Server หรือ `python -m http.server` แล้วเข้า `http://localhost:8000`

## การส่งออกข้อมูล

`assets/js/core/save.js` สร้างไฟล์ CSV แบบรองรับ Excel ผ่าน `savePlayer()` และ `saveGame(data)`

## Google Apps Script API

- โค้ด Web App อยู่ใน `apps-script/Code.gs` และ `apps-script/AddUserDialog.html` ให้นำไปใส่ใน Apps Script project ที่ผูกกับ Google Sheet
- ตั้งค่า ID ของชีตใน Apps Script: เปิด **Project Settings** (ไอคอนเฟือง) → **Script Properties** → **Add script property** แล้วใส่ Property `SPREADSHEET_ID` และ Value เป็น ID ที่อยู่ระหว่าง `/d/` กับ `/edit` ใน URL ของชีต (ใส่เฉพาะ ID ไม่ใช่ URL) จากนั้นกดบันทึก
- แท็บ `Users` ต้องมีหัวคอลัมน์ `Student_ID`, `Password_Hash`, `Full_Name` ตามชื่อนี้
- ตั้งคอลัมน์ `Student_ID` เป็น Plain text หากต้องเก็บเลขศูนย์นำหน้า
- เปิดชีตแล้วใช้เมนู **Game Users → Add user** เพื่อเพิ่มบัญชี หรือสมัครผ่านหน้า Register; ทั้งสองทางตรวจ Student_ID ซ้ำและ Apps Script จะสร้าง salted iterated HMAC-SHA256 hash
- API สาธารณะมี `register`, `login` และ `saveResult`; การสมัครสาธารณะยังไม่ยืนยันว่า Student_ID เป็นของผู้สมัคร จึงควรเพิ่มขั้นตอนยืนยันตัวตนของนักเรียนก่อนใช้งานจริง
- ห้ามกด Run ให้ `onOpen`, `showAddUserDialog` หรือ `addUserFromAdminForm` ใน Apps Script editor: ให้เปิดชีตที่ผูกสคริปต์ไว้และใช้เมนู **Game Users → Add user** แทน
- Deploy Apps Script เป็น Web App โดยให้ทำงานในสิทธิ์เจ้าของและเปิดสิทธิ์เรียกจากผู้ใช้เว็บ แล้วใส่ URL ใน `assets/js/core/gameApi.js` ตัวหน้าเว็บส่งรหัสผ่านผ่าน HTTPS แต่ไม่ได้ hash หรือบันทึกรหัสผ่านไว้ใน browser; อย่าเปิดเผยชีตให้สาธารณะ
- `saveResult` บันทึกลงแท็บ `Game_Results` ซึ่งสร้างให้อัตโนมัติ โดยเรียกจากฉากที่มีคะแนนด้วย `window.gameSave.saveResult({ gameId, score, details })`; ฟังก์ชันจะใส่ token จาก game state ให้
- การให้ Web App รันในสิทธิ์เจ้าของและเปิดให้ผู้ใช้ทั่วไปเรียกได้ทำให้ endpoint เป็น public ต้องจำกัดข้อมูลที่รับและไม่เปิด API สำหรับอ่านตาราง ผู้ใช้ที่ล็อกอินได้ token จะหมดอายุภายในหนึ่งชั่วโมง
- GitHub Pages กับ Apps Script อาจติด CORS ในบางการตั้งค่า หากหน้าเว็บเรียก API ไม่ได้ อย่าใช้ `no-cors` เพราะจะอ่านผล login ไม่ได้ ต้องใช้ proxy ที่รองรับ CORS หรือโฮสต์หน้าเว็บผ่าน Apps Script HTML Service
- Apps Script และ Google Sheets มีโควตาและข้อจำกัดด้าน concurrency; การ hash แบบวนซ้ำเพิ่มเวลาต่อการ login จึงไม่รับประกันการรองรับผู้ใช้พร้อมกัน 100–1,000 คน ควรทดสอบโหลดก่อนใช้งานจริง
- การ hash แบบ HMAC chain ในตัวอย่างนี้เป็นวิธีเฉพาะสำหรับเดโม ไม่ใช่ PBKDF2/Argon2 มาตรฐาน; ไม่ควรใช้เก็บรหัสผ่านบัญชีจริงหรือข้อมูลสำคัญ
