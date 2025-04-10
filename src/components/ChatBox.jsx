// components/ChatBox.jsx
import { useState, useEffect, useRef } from 'react';
import axios from '../axiosInstance';
import { useUser } from '../context/UserContext';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ChatBox() {
  const { user } = useUser();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Fetch lịch sử chat từ backend khi mở khung chat
  useEffect(() => {
    if (!user?.id) return;
    axios.get(`/lich-su-chat/${user.id}`)
      .then(res => {
        const loaded = [];
        res.data.forEach(record => {
          const time = new Date(record.create_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          loaded.push({ sender: 'user', text: record.cauhoi, time });
          loaded.push({ sender: 'bot', text: record.cautraloi, time });
        });
        setMessages(loaded);
      })
      .catch(err => console.error('Lỗi load lịch sử chat:', err));
  }, [user]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, time: timeNow }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await axios.post('/chat', {
        id_ungvien: user.id,
        message: userMsg
      });
      setMessages(prev => [...prev, { sender: 'bot', text: res.data.response, time: timeNow }]);
    } catch (err) {
      console.error('Lỗi khi gọi chatbot:', err);
      setMessages(prev => [...prev, { sender: 'bot', text: '⚠️ Xin lỗi, có lỗi xảy ra.', time: timeNow }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-4 py-2 space-y-3 overflow-y-auto max-h-[400px]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex items-end ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'bot' && <Bot className="w-6 h-6 mr-2 text-gray-500" />}
            <div className={`max-w-[75%] px-3 py-2 rounded-lg text-sm ${
              msg.sender === 'user'
                ? 'bg-orange-100 text-right '
                : 'bg-gray-100 '
            }`}>
              <div className="whitespace-pre-line text-justify">{msg.text}</div>
              <div className="text-xs text-gray-400 mt-1">{msg.time}</div>
            </div>
            {msg.sender === 'user' && <User className="w-6 h-6 ml-2 text-gray-500" />}
          </div>
        ))}

        {isTyping && (
          <div className="text-sm text-gray-500 flex items-center space-x-2">
            <div className="loader grid grid-cols-3 gap-[2px]">
              {[...Array(9)].map((_, i) => (
                <div key={i} className={`square`} id={`sq${i + 1}`}></div>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t p-2 flex gap-2">
        <input
          type="text"
          className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none"
          placeholder="Nhập câu hỏi..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={handleSend}
          className="bg-orange-400 text-white px-4 py-2 rounded-lg hover:bg-orange-500 text-sm"
        >
          <p style={{ fontFamily: "Menlo, Roboto Mono, monospace" }}>
            Gửi
          </p>

        </button>
      </div>
    </div>
  );
}