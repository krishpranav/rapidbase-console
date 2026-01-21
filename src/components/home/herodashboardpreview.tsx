"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HeroDashboardPreview() {
  const [activeTab, setActiveTab] = useState(0);
  const [metrics, setMetrics] = useState([
    { label: "Requests", value: 1234567, change: 12 },
    { label: "Latency", value: 23, change: -8 },
    { label: "Users", value: 45321, change: 24 },
  ]);

  const tabs = ["Overview", "Database", "API", "Logs"];

  // Animate metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((m) => ({
          ...m,
          value: m.value + Math.floor(Math.random() * 100) - 50,
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Auto-switch tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [tabs.length]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-gray-50 to-gray-100 rounded-[32px] overflow-hidden shadow-2xl">
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 p-8"
      >
        <div className="bg-white rounded-2xl shadow-lg h-full overflow-hidden flex flex-col">
          {/* Browser Chrome */}
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 ml-6 bg-white rounded-lg px-4 py-2 text-xs text-gray-400 font-mono">
              console.rapidbase.dev/projects
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 px-6 pt-4 border-b border-gray-100">
            {tabs.map((tab, i) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  activeTab === i
                    ? "bg-white text-graphite border-b-2 border-graphite"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                animate={{
                  opacity: activeTab === i ? 1 : 0.6,
                }}
              >
                {tab}
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-hidden">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-50 rounded-xl p-4"
                >
                  <div className="text-xs text-gray-500 mb-1">
                    {metric.label}
                  </div>
                  <motion.div
                    key={metric.value}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-2xl font-bold"
                  >
                    {metric.label === "Latency"
                      ? `${metric.value}ms`
                      : formatNumber(metric.value)}
                  </motion.div>
                  <div
                    className={`text-xs mt-1 ${
                      metric.change > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {metric.change > 0 ? "+" : ""}
                    {metric.change}%
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Activity Graph */}
            <div className="bg-gray-50 rounded-xl p-6 h-32 relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 100">
                <motion.path
                  d="M0,80 Q50,20 100,40 T200,60 T300,30 T400,50"
                  fill="none"
                  stroke="#0071e3"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 2,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                />
                <motion.path
                  d="M0,80 Q50,20 100,40 T200,60 T300,30 T400,50"
                  fill="none"
                  stroke="#0071e3"
                  strokeWidth="2"
                  opacity="0.2"
                  strokeDasharray="5,5"
                />
              </svg>
            </div>

            {/* Recent Activity */}
            <div className="mt-4 space-y-2">
              {["Database query executed", "API request processed", "User authenticated"].map(
                (text, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-3 text-xs text-gray-600"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                      className="w-2 h-2 rounded-full bg-green-500"
                    />
                    <div className="flex-1 bg-gray-100 rounded px-3 py-2">
                      {text}
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
