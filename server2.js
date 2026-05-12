const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(cors()); 
app.use(express.json()); 

let members = [
  { name: "Joe", lastname: "Starchaser", position: "Developer", id: "1" },
  { name: "Bank", lastname: "Icesender", position: "Designer", id: "2" },
  { name: "Prem", lastname: "Oldschool", position: "TechLeader", id: "3" },
  { name: "Ong", lastname: "Smiler", position: "Owner", id: "4" },
  { name: "Fong", lastname: "Tuidui", position: "Gayking", id: "5" },
  { name: "Win", lastname: "lnwprogammer", position: "Programmer", id: "6" },
];

app.get("/members", (req, res) => {
  res.json(members);
});

app.post("/members", (req, res) => {
  const newMember = {
    ...req.body,
    id: Date.now().toString() 
  };
  members.push(newMember);
  res.status(201).json(newMember);
});

app.delete("/members/:id", (req, res) => {
  const { id } = req.params;
  members = members.filter(m => m.id !== id);
  res.status(200).json({ message: "Deleted successfully" });
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});