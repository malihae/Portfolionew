"use client";

import { motion } from "framer-motion";

// Nodes are laid out as a small parse tree (top) that visually resolves
// into a denser, more connected graph (bottom) — a literal image of the
// two disciplines this portfolio is built on: compilers and learned systems.
const nodes = [
  { id: "root", x: 260, y: 40, r: 7 },
  { id: "a", x: 150, y: 130, r: 6 },
  { id: "b", x: 370, y: 130, r: 6 },
  { id: "c", x: 90, y: 230, r: 5 },
  { id: "d", x: 210, y: 230, r: 5 },
  { id: "e", x: 320, y: 230, r: 5 },
  { id: "f", x: 430, y: 230, r: 5 },
  { id: "g", x: 60, y: 330, r: 4 },
  { id: "h", x: 160, y: 330, r: 4 },
  { id: "i", x: 260, y: 330, r: 4 },
  { id: "j", x: 360, y: 330, r: 4 },
  { id: "k", x: 460, y: 330, r: 4 },
];

const edges: [string, string][] = [
  ["root", "a"],
  ["root", "b"],
  ["a", "c"],
  ["a", "d"],
  ["b", "e"],
  ["b", "f"],
  ["c", "g"],
  ["c", "h"],
  ["d", "h"],
  ["d", "i"],
  ["e", "i"],
  ["e", "j"],
  ["f", "j"],
  ["f", "k"],
];

function find(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export default function SignatureGraph() {
  return (
    <svg
      viewBox="0 0 520 380"
      className="h-auto w-full max-w-xl"
      role="img"
      aria-label="Illustration of a parse tree resolving into a connected graph, representing compilers and learned systems"
    >
      {edges.map(([from, to], i) => {
        const a = find(from);
        const b = find(to);
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="currentColor"
            className="text-ash-300 dark:text-ash-600"
            strokeWidth={1.25}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          />
        );
      })}

      {nodes.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r}
          className={i === 0 ? "fill-brass" : i < 3 ? "fill-parse" : "fill-ash-400 dark:fill-ash-500"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 + i * 0.06, ease: "backOut" }}
        />
      ))}
    </svg>
  );
}
