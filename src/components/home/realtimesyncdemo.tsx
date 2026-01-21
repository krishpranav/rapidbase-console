"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Message {
  id: number;
  user: string;
  text: string;
  avatar: string;
}

export default function RealtimeSyncDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: "Alice", text: "Hey team!", avatar: "A" },
    { id: 2, user: "Bob", text: "Ready to sync?", avatar: "B" },
  ]);

  const [typing, setTyping] = useState(false);
  const [syncPulse, setSyncPulse] = useState(0);

  const newMessages = [
    { user: "Charlie", text: "Just deployed the update", avatar: "C" },
    { user: "Diana", text: "Looking good! 🚀", avatar: "D" },
    { user: "Eve", text: "Real-time is so smooth", avatar: "E" },
  ];

  useEffect(() => {
    let messageIndex = 0;
    const interval = setInterval(() => {
      if (messageIndex < newMessages.length) {
        setTyping(true);
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { ...newMessages[messageIndex], id: Date.now() },
          ]);
          setTyping(false);
          setSyncPulse((p) => p + 1);
          messageIndex++;
        }, 1500);
      } else {
        // Reset
        messageIndex = 0;
        setMessages([
          { id: 1, user: "Alice", text: "Hey team!", avatar: "A" },
          { id: 2, user: "Bob", text: "Ready to sync?", avatar: "B" },
        ]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full aspect-square rounded-[40px] bg-white shadow-lg overflow-hidden p-8 flex items-center justify-center hover-lift">
      <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <motion.div
              key={syncPulse}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 1 }}
              className="w-2 h-2 rounded-full bg-green-500"
            />
            <span className="text-sm font-semibold text-gray-700">
              Real-time Sync
            </span>
          </div>
          <span className="text-xs text-gray-400">
            {messages.length} messages
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-hidden space-y-3">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold">
                  {message.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-gray-700 mb-1">
                    {message.user}
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 text-sm text-gray-600 shadow-sm">
                    {message.text}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          <AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white text-xs font-bold">
                  ?
                </div>
                <div className="bg-white rounded-lg px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                        className="w-2 h-2 rounded-full bg-gray-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sync Status */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">sync</span>
            <motion.span
              key={syncPulse}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Synced {syncPulse > 0 && "• Just now"}
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
}
