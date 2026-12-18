# Project Game Kind By Path

## โครงสร้าง

- `index.html`: หน้าเดียว มีเฉพาะ `<div id="game"></div>`
- `assets/css`: stylesheet หลักและ CSS แยกตามฉาก
- `assets/js`: scene manager, state, asset loader, fullscreen และ scene modules
- `assets/images`: รูปและตัวละครทั้งหมด
- ฉากเริ่มต้น `00-login` เป็นหน้าเข้าสู่ระบบ; การ Login ครั้งแรกจะเริ่มที่ `01-start` และครั้งถัดไปจะกลับไปยังฉากล่าสุดที่บันทึกไว้
- หน้า `00-register` แยกเป็น scene/CSS ของตัวเองและไม่ผูกกับ state ของเกม หากเลิกใช้ ให้เอา route ของหน้านี้ออกจาก `sceneManager.js` และเอาลิงก์ Sign Up ออกจาก `00_login.js` ด้วย ส่วนฉากเกมอื่นไม่ต้องแก้

## การรัน

เปิดผ่าน Local Server เช่น VS Code Live Server หรือ `python -m http.server` แล้วเข้า `http://localhost:8000`

## การส่งออกข้อมูล

`assets/js/core/save.js` สร้างไฟล์ CSV แบบรองรับ Excel ผ่าน `savePlayer()` และ `saveGame(data)`

## Google Apps Script API

- โค้ด Web App อยู่ใน `apps-script/Code.gs` และ `apps-script/AddUserDialog.html` ให้นำไปใส่ใน Apps Script project ที่ผูกกับ Google Sheet
- เมื่อเปลี่ยนรหัสฉากที่ใช้ใน URL/hash ให้เพิ่มรหัสนั้นใน `isValidProgressScene_()` ใน `apps-script/Code.gs` ด้วย มิฉะนั้น API จะปฏิเสธการบันทึกความคืบหน้าของฉากนั้น
- ตั้งค่า ID ของชีตใน Apps Script: เปิด **Project Settings** (ไอคอนเฟือง) → **Script Properties** → **Add script property** แล้วใส่ Property `SPREADSHEET_ID` และ Value เป็น ID ที่อยู่ระหว่าง `/d/` กับ `/edit` ใน URL ของชีต (ใส่เฉพาะ ID ไม่ใช่ URL) จากนั้นกดบันทึก
- แอปจะสร้าง/ตรวจหัวคอลัมน์ `Users` และ `MiniGame_logs` อัตโนมัติเมื่อเรียก API ครั้งแรก โดยต้องใส่ `SPREADSHEET_ID` ใน Script Properties
- ตั้งคอลัมน์ `Student_ID` เป็น Plain text หากต้องเก็บเลขศูนย์นำหน้า
- เปิดชีตแล้วใช้เมนู **Game Users → Add user** เพื่อเพิ่มบัญชี หรือสมัครผ่านหน้า Register; ทั้งสองทางตรวจ Student_ID ซ้ำและ Apps Script จะสร้าง salted iterated HMAC-SHA256 hash
- API ใช้เฉพาะ 2 แท็บข้อมูลเกมคือ `Users` และ `MiniGame_logs`
- API สาธารณะมี `register`, `login`, `touchSession` และ `saveProgress`; ไม่สร้างหรือเพิ่มแถวลงแท็บแยกตามรอบการเล่น
- เมนูแฮมเบอร์เกอร์มีปุ่ม `เลือกด่าน` สำหรับกลับไปเล่นฉากต่าง ๆ ที่เปิดให้เลือกได้
- ปุ่ม `เลือกด่าน` ใช้งานได้เฉพาะเมื่อ `Is_Completed` เป็น `true`; ระหว่างเกมยังไม่จบจะปิดการใช้งาน และไม่แสดงตัวเลือกฉากสร้างตัวละคร
- การสมัครสาธารณะยังไม่ยืนยันว่า Student_ID เป็นของผู้สมัคร จึงควรเพิ่มขั้นตอนยืนยันตัวตนของนักเรียนก่อนใช้งานจริง
- ห้ามกด Run ให้ `onOpen`, `showAddUserDialog` หรือ `addUserFromAdminForm` ใน Apps Script editor: ให้เปิดชีตที่ผูกสคริปต์ไว้และใช้เมนู **Game Users → Add user** แทน
- Deploy Apps Script เป็น Web App โดยให้ทำงานในสิทธิ์เจ้าของและเปิดสิทธิ์เรียกจากผู้ใช้เว็บ แล้วใส่ URL ใน `assets/js/core/gameApi.js`; เมื่อแก้ `Code.gs` ให้ Deploy เวอร์ชันใหม่ก่อนใช้งาน ตัวหน้าเว็บส่งรหัสผ่านผ่าน HTTPS แต่ไม่ได้ hash หรือบันทึกรหัสผ่านไว้ใน browser; อย่าเปิดเผยชีตให้สาธารณะ
- การให้ Web App รันในสิทธิ์เจ้าของและเปิดให้ผู้ใช้ทั่วไปเรียกได้ทำให้ endpoint เป็น public ต้องจำกัดข้อมูลที่รับและไม่เปิด API สำหรับอ่านตาราง token ล็อกอินจะหมดอายุหลังไม่มีการใช้งาน 10 นาที และต่ออายุเมื่อมีการใช้งาน ทั้งนี้ Apps Script Web App ไม่เปิดเผย IP ของผู้เรียกให้สคริปต์ จึงผูกเซสชันกับ IP ไม่ได้
- GitHub Pages กับ Apps Script อาจติด CORS ในบางการตั้งค่า หากหน้าเว็บเรียก API ไม่ได้ อย่าใช้ `no-cors` เพราะจะอ่านผล login ไม่ได้ ต้องใช้ proxy ที่รองรับ CORS หรือโฮสต์หน้าเว็บผ่าน Apps Script HTML Service
- Apps Script และ Google Sheets มีโควตาและข้อจำกัดด้าน concurrency; การ hash แบบวนซ้ำเพิ่มเวลาต่อการ login จึงไม่รับประกันการรองรับผู้ใช้พร้อมกัน 100–1,000 คน ควรทดสอบโหลดก่อนใช้งานจริง
- การ hash แบบ HMAC chain ในตัวอย่างนี้เป็นวิธีเฉพาะสำหรับเดโม ไม่ใช่ PBKDF2/Argon2 มาตรฐาน; ไม่ควรใช้เก็บรหัสผ่านบัญชีจริงหรือข้อมูลสำคัญ

## โครงสร้าง Payload สำหรับบันทึกความคืบหน้า

`Users` เก็บข้อมูลบัญชีและรอบที่ดีที่สุด แต่ละ Student_ID มี 1 แถว:

```text
Student_ID | Password_Hash | Full_Name | Nickname_In_Game | Char_Gender
Current_Scene | Total_Score | Total_Duration_Sec | Unlocked_Items | Is_Completed
```

`MiniGame_logs` เก็บคำตอบล่าสุดและคะแนนสูงสุดต่อมินิเกม แต่ละ Student_ID มี 1 แถว คอลัมน์ `*_Text` จะถูกทับด้วยคำตอบล่าสุด และคอลัมน์ `*_Score` จะถูกทับเฉพาะเมื่อคะแนนใหม่สูงกว่าเดิม

ตัวอย่างการส่งผลฉาก `S04`:

```json
{
  "action": "saveProgress",
  "token": "session-token",
  "progress": {
    "currentScene": "S04",
    "nicknameInGame": "ชื่อผู้เล่น",
    "charGender": "boy",
    "unlockedItems": "S04_STRESS_POWER",
    "isCompleted": false,
    "attemptTotalScore": 4200,
    "attemptTotalDurationSec": 780,
    "textAnswers": {
      "S04_Reflection_Text": "คำตอบ Reflection ฉบับล่าสุด"
    },
    "scores": {
      "S04_MG1_Score": 1000,
      "S04_MG2_Score": 800,
      "S04_MG3_Quiz_Score": 833
    }
  }
}
```

- อัปเดต `Current_Scene`, ชื่อ, เพศ และ Item ทุกครั้ง
- อัปเดต `Total_Score` เมื่อรอบใหม่สูงกว่าเดิม หรือเท่ากันแต่เวลาน้อยกว่าเดิม
- คอลัมน์คะแนนทุกช่องรับจำนวนเต็มหรือเลขทศนิยมที่ไม่ติดลบ และอัปเดตเฉพาะค่าที่มากกว่าเดิม
- ฉาก 8 ส่งคำตอบผ่าน `S08_Q1_LearnMind_Text`, `S08_Q2_SelfRemind_Text`, `S08_Q3_CheerOthers_Text`
- ฉาก 9 บันทึกไอเทมที่ได้จากแต่ละ checkpoint ไว้ใน `Unlocked_Items` และกลับมาเล่นต่อจาก checkpoint ถัดไปได้
- ฉาก 10/11 ส่งข้อความฉากผ่าน `S10_Reflection_Text` หรือ `S11_Reflection_Text`
