// components/ChatWidget.jsx
import { useState } from 'react';
import ChatBox from './ChatBox';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
          key="chatbox"
          initial={{
            opacity: 0,
            scale: 0.3,
            y: 50,
            transformOrigin: 'bottom right'
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            transformOrigin: 'bottom right'
          }}
          exit={{
            opacity: 0,
            scale: 0.3,
            y: 50,
            transformOrigin: 'bottom right'
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-24 right-6 w-80 max-h-[500px] bg-white rounded-xl border flex flex-col z-50 shadow-lg"
        >
          <div className="bg-green-400 text-white px-4 py-2 rounded-t-xl font-semibold">
            <p style={{ fontFamily: 'Menlo, Roboto Mono, monospace' }}>
              Trợ lý ảo Jobly
            </p>
          </div>
          <ChatBox />
        </motion.div>
        
        )}
      </AnimatePresence>

      <button
        // onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-white text-white p-4 rounded-full shadow-lg hover:bg-white"
      >
        
        {/* <MessageCircle className="w-6 h-6" /> */}
      <input type="checkbox" id="checkbox" onClick={() => setIsOpen(!isOpen)}/>
          <label for="checkbox" class="toggle">
              <div class="bars" id="bar1" style={{backgroundColor: "#6366f1"}}></div>
              <div class="bars" id="bar2"></div>
              <div class="bars" id="bar3" style={{backgroundColor: "#6366f1"}}></div>
          </label>
      </button>

      
    </div>
  );
}
