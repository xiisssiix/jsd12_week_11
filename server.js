const http = require("http");

const port = 3000;

const genMate = [
  { name: "Joe", lastname: "Starchaser", id: 1 },
  { name: "Bank", lastname: "Icesender", id: 2 },
  { name: "Fong", lastname: "Grean", id: 3 },
  { name: "Prem", lastname: "Oldschool", id: 4 },
  { name: "Ong", lastname: "Jokersmile", id: 5 },
  { name: "Winner", lastname: "lnwprogram", id: 6 }
];

const server = http.createServer((req, res) => {
  // 1. หน้าแรก
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Welcome to genmate C");
  } 
  
  // 2. แสดงรายชื่อทั้งหมด
  else if (req.url === "/users" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(genMate));
  } 

  // 3. สุ่มรายชื่อ (แก้ไขตรงนี้)
  else if (req.url === "/randomPerson" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    
    // สุ่ม Index จากความยาวของ Array
    const randomIndex = Math.floor(Math.random() * genMate.length);
    const randomPerson = genMate[randomIndex];

    res.end(JSON.stringify(randomPerson));
  }
  
  // 4. กรณีไม่พบหน้า
  else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("ไม่พบหน้าที่คุณต้องการ");
  }
});

server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port} 🌍`);
});