import { useState, useEffect } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/messages")
      .then(res => res.json())
      .then(data => setMessages(data));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text) return;

    fetch("http://localhost:5000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    })
      .then(res => res.json())
      .then(newMessage => {
        setMessages(prev => [...prev, newMessage]);
        setText("");
      });
  }

  function deleteMessage(id) {
    fetch(`http://localhost:5000/messages/${id}`, {
      method: "DELETE"
    }).then(() => {
      setMessages(prev => prev.filter(m => m.id !== id));
    });
  }

  return (
    <div className="container">
      <h1>PulseBoard</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Write a message..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button>Add</button>
      </form>

      <div className="list">
        {messages.map(msg => (
          <div key={msg.id} className="card">
            <p>{msg.text}</p>
            <button onClick={() => deleteMessage(msg.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
