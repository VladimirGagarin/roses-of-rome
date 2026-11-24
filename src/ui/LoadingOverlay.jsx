import { useEffect, useRef, useState } from "react";
import {
  useLoadingStore,
  selectIsLoading,
  selectIsFromAudio,
} from "./loadingStore";
import "./LoadingOverlay.css";

const PHRASES = [
  "AETERNUM FLOREAMUS",
  "TUSTAWI MILELE",
  "LET US US BLOOM FOREVER",
];

const LINE_TYPE_MS = 700;
const LINE_HOLD_MS = 460;
const CLEAR_MS = 150;
const SCRAMBLE_MS = 55;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+<>/\\|";

function ghostText(phrase, typedCount, tick) {
  return phrase
    .slice(typedCount)
    .split("")
    .map((char, index) => {
      if (char === " ") return " ";
      const code = char.charCodeAt(0) + index * 7 + tick * 3;
      return GLYPHS[code % GLYPHS.length];
    })
    .join("");
}

export default function LoadingOverlay() {
  const isLoading = useLoadingStore(selectIsLoading);
  const isFromAudio = useLoadingStore(selectIsFromAudio);
  const [visible, setVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState("typing");
  const [scrambleTick, setScrambleTick] = useState(0);
  const loadingRef = useRef(isLoading);
  const wasLoadingRef = useRef(false);

  loadingRef.current = isLoading;

  useEffect(() => {
    if (isLoading && !wasLoadingRef.current) {
      setVisible(true);
      setLineIndex(0);
      setCharCount(0);
      setPhase("typing");
    }
    wasLoadingRef.current = isLoading;
  }, [isLoading]);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(
      () => setScrambleTick((value) => value + 1),
      SCRAMBLE_MS
    );
    return () => clearInterval(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const phrase = PHRASES[lineIndex];
    const typeDelay = Math.max(1, Math.round(LINE_TYPE_MS / phrase.length));
    let delay = 0;

    if (phase === "typing") {
      delay = charCount < phrase.length ? typeDelay : 0;
    } else if (phase === "hold") {
      delay = LINE_HOLD_MS;
    } else if (phase === "clearing") {
      delay = CLEAR_MS;
    }

    const timer = setTimeout(() => {
      if (phase === "typing") {
        if (charCount < phrase.length) setCharCount(charCount + 1);
        else setPhase("hold");
      } else if (phase === "hold") {
        setPhase(lineIndex === PHRASES.length - 1 ? "cycleEnd" : "clearing");
      } else if (phase === "clearing") {
        setLineIndex(lineIndex + 1);
        setCharCount(0);
        setPhase("typing");
      } else if (loadingRef.current) {
        setLineIndex(0);
        setCharCount(0);
        setPhase("typing");
      } else {
        setVisible(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [visible, phase, lineIndex, charCount]);

  if (!visible) return null;

  const phrase = PHRASES[lineIndex];
  const ghost = ghostText(phrase, charCount, scrambleTick);

  return (
    <div
      className="loading-overlay"
      role="status"
      aria-live="polite"
      aria-label={
        isFromAudio
          ? "Audio loading. Aeternum Floreamus. Tustawi Milele. Let us us bloom forever."
          : "Page loading. Aeternum Floreamus. Tustawi Milele. Let us us bloom forever."
      }
    >
      <div className="loading-frame" aria-hidden="true">
        <span className="loading-kicker">Roses of Rome</span>
        <div className={`loading-lines${phase === "clearing" ? " clearing" : ""}`}>
          <div className="loading-line active">
            <span className="loading-text">{phrase.slice(0, charCount)}</span>
            {phase !== "clearing" && <span className="loading-caret">|</span>}
            {ghost && <span className="loading-ghost">{ghost}</span>}
          </div>
        </div>
        <div className="loading-meter">
          <span />
        </div>
        <span className="loading-status">
          {isFromAudio ? "Audio buffering" : "Aeternum floreamus"}
        </span>
      </div>
    </div>
  );
}
