import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000";

function App() {
  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/messages`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error("Error fetching messages:", err));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    fetch(`${API_URL}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    })
      .then((res) => res.json())
      .then((newMessage) => {
        setMessages((prev) => [...prev, newMessage]);
        setText("");
      })
      .catch((err) => console.error("Error adding message:", err));
  }

  // 🔹 Delete message
  function deleteMessage(id) {
    fetch(`${API_URL}/messages/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      })
      .catch((err) => console.error("Error deleting message:", err));
  }

  return (
    <div className="container">
      <h1>PulseBoard</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="list">
        {messages.length === 0 && <p>No messages yet</p>}

        {messages.map((msg) => (
          <div key={msg.id} className="card">
            <p>{msg.text}</p>
            <button onClick={() => deleteMessage(msg.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
