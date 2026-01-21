"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const codeSnippets = [
  `import { rapidbase } from '@rapidbase/sdk';

const db = rapidbase.database();

// Real-time subscription
const todos = await db
  .collection('todos')
  .where('status', '==', 'active')
  .onSnapshot((snapshot) => {
    console.log('Updated:', snapshot.docs);
  });`,
  `import { auth } from '@rapidbase/sdk';

// Authenticate user
const user = await auth.signIn({
  email: 'user@example.com',
  password: 'secure_password'
});

console.log('Logged in:', user.uid);`,
  `import { functions } from '@rapidbase/sdk';

// Call edge function
const result = await functions
  .call('processPayment', {
    amount: 99.99,
    currency: 'USD'
  });

console.log('Payment processed:', result);`,
];

export default function CodeEditorPreview() {
  const [currentSnippet, setCurrentSnippet] = useState(0);
  const [displayedCode, setDisplayedCode] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const snippet = codeSnippets[currentSnippet];

    if (currentIndex < snippet.length) {
      const timeout = setTimeout(() => {
        setDisplayedCode(snippet.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
        setCurrentIndex(0);
        setDisplayedCode("");
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, currentSnippet]);

  return (
    <div className="w-full aspect-[4/5] bg-gradient-to-br from-slate-900 to-slate-800 rounded-[40px] shadow-lg overflow-hidden p-8 hover-lift">
      <div className="w-full h-full bg-[#1e1e1e] rounded-2xl overflow-hidden flex flex-col">
        {/* Editor Header */}
        <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-gray-700">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-gray-400 font-mono">
              rapidbase-app.ts
            </span>
          </div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs text-blue-400"
          >
            ● TypeScript
          </motion.div>
        </div>

        {/* Line Numbers & Code */}
        <div className="flex-1 flex overflow-hidden">
          <div className="w-12 bg-[#1e1e1e] border-r border-gray-700 py-4">
            {displayedCode.split("\n").map((_, i) => (
              <div
                key={i}
                className="text-xs text-gray-600 text-right px-2 leading-6 font-mono"
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div className="flex-1 p-4 overflow-auto">
            <pre className="text-xs font-mono leading-6">
              <code className="text-gray-300">
                {displayedCode.split("\n").map((line, i) => (
                  <div key={i}>
                    {line.split(/(\s+|[{}();,])/).map((part, j) => {
                      let className = "text-gray-300";
                      if (
                        ["import", "const", "await", "from"].includes(
                          part.trim()
                        )
                      )
                        className = "text-purple-400";
                      else if (part.includes("'") || part.includes('"'))
                        className = "text-green-400";
                      else if (part.includes("//")) className = "text-gray-500";
                      else if (["db", "auth", "functions"].includes(part))
                        className = "text-blue-400";

                      return (
                        <span key={j} className={className}>
                          {part}
                        </span>
                      );
                    })}
                  </div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-white ml-1"
                />
              </code>
            </pre>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-[#007acc] px-4 py-1 flex items-center justify-between text-xs text-white">
          <div className="flex items-center gap-4">
            <span>Ln {displayedCode.split("\n").length}, Col {currentIndex}</span>
            <span>TypeScript</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ✓ Type-safe
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
}
