"use client";

import { useEffect, useState } from "react";

export default function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2400
    );
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-block overflow-hidden align-bottom text-accent">
      <span key={index} className="word-in inline-block" aria-hidden="true">
        {words[index]}
      </span>
    </span>
  );
}
