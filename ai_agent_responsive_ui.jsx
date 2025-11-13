import { useState } from 'react';

export default function AIAgentChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const webhookUrl = 'https://asylkhan.app.n8n.cloud/webhook/20c2c4f7-e12f-4cff-9bf3-a82c171e9d52/webhook';

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      const data = await response.json();
      const botMessage = { sender: 'bot', text: data.reply || 'Нет ответа от бота 😕' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Ошибка соединения 🚫' }]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-purple-800 to-purple-950 text-white p-2 sm:p-6">
      <div className="flex-1 overflow-y-auto mb-4 p-3 sm:p-4 rounded-2xl bg-purple-900/50 shadow-inner">
        {messages.map((msg, i) => (
          <div key={i} className={`my-2 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] sm:max-w-[60%] px-3 py-2 rounded-2xl text-sm sm:text-base shadow-md ${
                msg.sender === 'user'
                  ? 'bg-purple-600 text-white rounded-br-none'
                  : 'bg-purple-300 text-purple-900 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Напиши сообщение..."
          className="flex-1 px-3 sm:px-4 py-2 rounded-full bg-purple-700/50 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-purple-300 text-sm sm:text-base"
        />
        <button
          onClick={sendMessage}
          className="bg-purple-600 hover:bg-purple-500 transition px-4 sm:px-6 py-2 rounded-full shadow-md"
        >
          ➤
        </button>
      </div>
    </div>
  );
}
