import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ChatPage = () => {
  const { name } = useParams();
  const [messages, setMessages] = useState([
    { from: 'them', text: `Hey! This is ${name}` },
    { from: 'me', text: 'Hi! Nice to connect with you.' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { from: 'me', text: input }]);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-tr from-purple-800 via-indigo-900 to-blue-900 text-white relative">
      {/* Header */}
      <header className="p-4 flex items-center gap-3 border-b border-white/10 shadow-md bg-white/10 backdrop-blur">
        <img
          src={`https://i.pravatar.cc/100?u=${name}`}
          alt={name}
          className="w-10 h-10 rounded-full border-2 border-indigo-300"
        />
        <div>
          <h2 className="text-lg font-bold">{name}</h2>
          <p className="text-sm text-green-300">Online</p>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`relative px-4 py-2 rounded-2xl shadow-md max-w-sm ${
                msg.from === 'me'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-white/20 text-white rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={endRef}></div>
      </div>

      {/* Input */}
      <div className="p-4 bg-white/10 backdrop-blur flex items-center gap-3 border-t border-white/10">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Type a message..."
          className="flex-1 p-2 rounded-full text-black"
        />
        <button
          onClick={handleSend}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full shadow transition"
        >
          ➤
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
