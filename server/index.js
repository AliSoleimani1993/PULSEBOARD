const express = require("express");
const cors = require("cors");
const fs = require("fs");
const crypto = require("crypto");


//make the app
const app = express();


//middleware

app.use(cors());
app.use(express.json());

const FILE = "./messages.json";

function readMessages() {
    const data = fs.readFileSync(FILE, "utf-8");
    return JSON.parse(data);
}

function writeMessages(messages) {
    fs.writeFileSync(FILE, JSON.stringify(messages, null, 2))
}


app.get("/", (req, res) => {
  res.send("Backend is running");
});


app.get("/messages", (req, res) => {
  const messages = readMessages();
  res.json(messages);
});

app.post("/messages", (req, res) => {
  const messages = readMessages();

  const newMessage = {
    id: crypto.randomUUID(), 
    text: req.body.text,
    createdAt: new Date().toISOString()
  };

  messages.push(newMessage);
  writeMessages(messages);

  res.status(201).json(newMessage);
});

app.delete("/messages/:id", (req, res) => {
  const messages = readMessages();
  const updated = messages.filter(m => m.id !== req.params.id);

  writeMessages(updated);
  res.json({ success: true });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});