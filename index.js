const express = require("express");
const app = express();
const port = 3000;

const genMate = [
  { name: "Joe", lastname: "Starchaser", id: 1 },
  { name: "Bank", lastname: "Icesender", id: 2 },
  { name: "Fong", lastname: "Grean", id: 3 },
  { name: "Prem", lastname: "Oldschool", id: 4 },
  { name: "Ong", lastname: "Jokersmile", id: 5 },
  { name: "Winner", lastname: "lnwprogram", id: 6 }
];

// 1. หน้าแรก
app.get("/", (req, res) => {
  res.send("Welcome to genmate C");
});

// 2. แสดงรายชื่อทั้งหมด
app.get("/users", (req, res) => {
  res.json(genMate);
});

// 3. สุ่มรายชื่อ
app.get("/randomPerson", (req, res) => {
  const randomIndex = Math.floor(Math.random() * genMate.length);
  res.json(genMate[randomIndex]);
});

// 4. กรณีไม่พบหน้า (Middleware สำหรับ 404)
app.use((req, res) => {
  res.status(404).send("ไม่พบหน้าที่คุณต้องการ");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port} 🌍`);
});