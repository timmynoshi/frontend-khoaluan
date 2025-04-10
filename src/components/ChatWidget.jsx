// components/ChatWidget.jsx
import { useState } from 'react';
import ChatBox from './ChatBox';
import { MessageCircle } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 max-h-[500px] bg-white rounded-xl border flex flex-col z-50">
          <div className="bg-orange-400 text-white px-4 py-2 rounded-t-xl font-semibold">
          <p style={{ fontFamily: "Menlo, Roboto Mono, monospace" }}>
            Trợ lý ảo Jobly
          </p>

          </div>
          <ChatBox />
        </div>
      )}

      <button
        // onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-white text-white p-4 rounded-full shadow-lg hover:bg-white"
      >
        {/* <MessageCircle className="w-6 h-6" /> */}
      <input type="checkbox" id="checkbox" onClick={() => setIsOpen(!isOpen)}/>
          <label for="checkbox" class="toggle">
              <div class="bars" id="bar1"></div>
              <div class="bars" id="bar2"></div>
              <div class="bars" id="bar3"></div>
          </label>
      </button>

      
    </div>
  );
}
