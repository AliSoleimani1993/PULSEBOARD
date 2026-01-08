const express = require("express");
const cors = require("cors");
const crypto = require("crypto"); 





const app = express();




app.use(cors());
app.use(express.json()); 

let messages = [];

app.get("/", (req, res) => {
  res.send("Backend is running");
});



app.get("/messages", (req, res) => {
res.json(messages);
});

app.post("/messages", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const newMessage = {
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
  };

messages.push(newMessage);

  res.status(201).json(newMessage);
});

app.delete("/messages/:id", (req, res) => {
  const { id } = req.params;
  messages = messages.filter((msg) => msg.id !== id);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
