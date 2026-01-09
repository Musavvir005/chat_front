import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";
const socket = io("https://chatbackend-qkoe.onrender.com");


function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.on("oldMessages", (msgs) => {
      setMessages(msgs);
    });

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;
    socket.emit("sendMessage", text);
    setText("");
  };

  return (
    <div className="app">
      <h1 className="title">💬 Simple Chat</h1>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div className="message" key={i}>
            {m.text}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div className="input-area">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
