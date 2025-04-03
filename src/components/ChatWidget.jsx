// components/ChatWidget.jsx
import { useState } from 'react';
import ChatBox from './ChatBox';
import { MessageCircle } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 max-h-[500px] bg-white rounded-xl shadow-lg border flex flex-col z-50">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-t-xl font-semibold">
            Trợ lý ảo JobFinder
          </div>
          <ChatBox />
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
