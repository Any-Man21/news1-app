"use client";

import { useEffect, useState } from "react";
import { LuSquare, LuVolume2 } from "react-icons/lu";
import { useMounted } from "@/hooks/useSaved";

/** Reads text aloud with the voice built into the reader's device. */
export default function ListenButton({ text, label = "Listen" }) {
  const [playing, setPlaying] = useState(false);
  const supported = useMounted() && "speechSynthesis" in window;

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!supported) return null;

  const toggle = () => {
    speechSynthesis.cancel();
    if (playing) return setPlaying(false);
    // Short sentences avoid a Chrome bug that cuts long passages off.
    const parts = text.match(/[^.!?]+[.!?”"]*/g) ?? [text];
    parts.forEach((part, i) => {
      const speech = new SpeechSynthesisUtterance(part.trim());
      speech.lang = "en-GB";
      if (i === parts.length - 1) speech.onend = () => setPlaying(false);
      speech.onerror = () => setPlaying(false);
      speechSynthesis.speak(speech);
    });
    setPlaying(true);
  };

  return (
    <button type="button" onClick={toggle} className="btn-quiet">
      {playing ? <LuSquare aria-hidden className="fill-current" /> : <LuVolume2 aria-hidden />}
      {playing ? "Stop" : label}
    </button>
  );
}
