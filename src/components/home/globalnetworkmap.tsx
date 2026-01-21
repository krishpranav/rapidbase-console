"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
  active: boolean;
}

export default function GlobalNetworkMap() {
  const [nodes, setNodes] = useState<Node[]>([
    { id: 1, x: 15, y: 30, label: "US-West", active: false },
    { id: 2, x: 25, y: 25, label: "US-East", active: false },
    { id: 3, x: 50, y: 20, label: "EU-Central", active: false },
    { id: 4, x: 70, y: 35, label: "Asia-Pacific", active: false },
    { id: 5, x: 85, y: 50, label: "Australia", active: false },
    { id: 6, x: 40, y: 55, label: "South America", active: false },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prev) =>
        prev.map((node) => ({
          ...node,
          active: Math.random() > 0.5,
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full">
        {nodes.map((node, i) =>
          nodes.slice(i + 1).map((targetNode) => (
            <motion.line
              key={`${node.id}-${targetNode.id}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${targetNode.x}%`}
              y2={`${targetNode.y}%`}
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{
                pathLength: 1,
                opacity: node.active || targetNode.active ? 0.6 : 0.2,
              }}
              transition={{ duration: 2 }}
            />
          ))
        )}

        {/* Animated Pulses */}
        {nodes
          .filter((n) => n.active)
          .map((node) => (
            <motion.circle
              key={`pulse-${node.id}`}
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="0"
              fill="none"
              stroke="rgba(59, 130, 246, 0.6)"
              strokeWidth="2"
              animate={{
                r: [0, 50],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          ))}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: node.active ? [1, 1.2, 1] : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <motion.div
              className={`w-3 h-3 rounded-full ${
                node.active ? "bg-blue-400" : "bg-gray-400"
              } shadow-lg`}
              animate={{
                boxShadow: node.active
                  ? [
                      "0 0 0 0 rgba(59, 130, 246, 0.7)",
                      "0 0 0 10px rgba(59, 130, 246, 0)",
                      "0 0 0 0 rgba(59, 130, 246, 0)",
                    ]
                  : "none",
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] text-white font-medium bg-black/50 px-2 py-1 rounded">
              {node.label}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Stats Overlay */}
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-3 text-white">
        <div className="text-xs text-gray-300 mb-1">Network Status</div>
        <div className="text-lg font-bold">
          {nodes.filter((n) => n.active).length}/{nodes.length} Active
        </div>
        <div className="text-xs text-green-400 mt-1">● All systems operational</div>
      </div>
    </div>
  );
}
