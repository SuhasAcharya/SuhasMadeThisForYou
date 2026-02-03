"use client";

import Image from "next/image";
import { useState, useCallback, useEffect, useMemo, useRef } from "react";

const CURSOR_NEAR_PX = 100;
const ZOOM_DURATION_MS = 2200;
const SHOWER_HEART_COUNT = 50;
const HEARTS = ["❤", "💕", "💗", "💖", "💝"];

const SUCCESS_MESSAGES: { title: string; subtitle: string }[] = [
  { title: "Yay! I'm so happy!", subtitle: "You made me the happiest." },
  { title: "I knew it!", subtitle: "My heart was right. Let's make it official on the 14th." },
  { title: "Best yes ever.", subtitle: "Valentine's Day just got a whole lot better." },
  { title: "You said yes!", subtitle: "I'm gonna remember this forever. Thank you." },
  { title: "Score!", subtitle: "You just made my entire year." },
  { title: "No take-backs!", subtitle: "You're stuck with me now. Just kidding — I'm the lucky one." },
  { title: "Plot twist: I'm crying.", subtitle: "Happy tears.\nYou're the best." },
  { title: "Mission accomplished.", subtitle: "Valentine secured. You're amazing." },
];

function pickSuccessMessage() {
  return SUCCESS_MESSAGES[Math.floor(Math.random() * SUCCESS_MESSAGES.length)];
}

const PRANK_STEPS: { src: string; buttonText: string; external?: boolean }[] = [
  { src: "/gorilla-prank.png", buttonText: "😂🙏 Ha, ha! I'm just kidding." },
  {
    src: "/meme2.png",
    buttonText: "Still kidding... 😅",
  },
  {
    src: "/meme3.png",
    buttonText: "I promise, last one! 🙏",
  },
];

export default function Home() {
  const [userName, setUserName] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showPrank, setShowPrank] = useState(false);
  const [prankIndex, setPrankIndex] = useState(0);
  const [successMessage, setSuccessMessage] = useState(SUCCESS_MESSAGES[0]);
  const [transitioning, setTransitioning] = useState(false);
  const [noButtonRunning, setNoButtonRunning] = useState(false);
  const [noPosition, setNoPosition] = useState({ left: 50, top: 50 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleNameSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = nameInput.trim();
      setUserName(trimmed || "there");
    },
    [nameInput]
  );

  const runAway = useCallback(() => {
    setNoPosition({
      left: Math.random() * 70 + 15,
      top: Math.random() * 60 + 20,
    });
  }, []);

  const startNoButtonRunning = useCallback(() => {
    const el = noButtonRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const centerX = (rect.left + rect.width / 2) / window.innerWidth * 100;
      const centerY = (rect.top + rect.height / 2) / window.innerHeight * 100;
      setNoPosition({ left: centerX, top: centerY });
    }
    setNoButtonRunning(true);
  }, []);

  const onYes = useCallback(() => {
    setTransitioning(true);
  }, []);

  useEffect(() => {
    if (!transitioning) return;
    const t = setTimeout(() => {
      setPrankIndex(0);
      setShowPrank(true);
      setTransitioning(false);
    }, ZOOM_DURATION_MS);
    return () => clearTimeout(t);
  }, [transitioning]);

  const onPrankContinue = useCallback(() => {
    if (prankIndex < PRANK_STEPS.length - 1) {
      setPrankIndex((i) => i + 1);
    } else {
      setSuccessMessage(pickSuccessMessage());
      setShowPrank(false);
      setAccepted(true);
    }
  }, [prankIndex]);

  useEffect(() => {
    if (!showPrank) return;
    const t = setTimeout(onPrankContinue, 5000);
    return () => clearTimeout(t);
  }, [showPrank, prankIndex, onPrankContinue]);

  useEffect(() => {
    if (!noButtonRunning) return;
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = (noPosition.left / 100) * window.innerWidth;
      const centerY = (noPosition.top / 100) * window.innerHeight;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < CURSOR_NEAR_PX) runAway();
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [noButtonRunning, noPosition, runAway]);

  const showerHearts = useMemo(() => {
    if (!transitioning) return [];
    return Array.from({ length: SHOWER_HEART_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 1.8 + Math.random() * 1.2,
      size: 16 + Math.random() * 24,
      char: HEARTS[Math.floor(Math.random() * HEARTS.length)],
    }));
  }, [transitioning]);

  if (userName === null) {
    return (
      <main className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col items-center justify-center p-4 sm:p-6">
        <div className="animate-fade-in w-full max-w-sm flex flex-col items-center gap-6">
          <h2 className="font-romance text-2xl sm:text-3xl font-bold text-valentine-wine text-center">
            What&apos;s your name?
          </h2>
          <form onSubmit={handleNameSubmit} className="w-full flex flex-col gap-4">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl border-2 border-rose-200 bg-white/90 text-valentine-wine placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 text-center text-lg"
              autoFocus
              autoComplete="name"
              maxLength={50}
            />
            <button
              type="submit"
              className="cursor-pointer w-full min-h-[48px] py-3.5 rounded-full bg-valentine-rose text-white font-semibold text-lg hover:bg-valentine-wine focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:ring-offset-2 transition-colors"
            >
              Continue
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (accepted) {
    return (
      <main className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col items-center justify-center gap-4 sm:gap-6 p-4 sm:p-6 md:p-8">
        <div className="animate-fade-in flex flex-col items-center w-full max-w-lg px-1">
          <p className="font-romance text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl font-bold text-valentine-wine text-center break-words">
            {successMessage.title}
          </p>
          <div className="text-lg sm:text-2xl md:text-3xl text-rose-700/90 text-center max-w-md mt-4 sm:mt-6 space-y-1 sm:space-y-2 w-full px-2">
            {successMessage.subtitle.split("\n").map((line, i) => (
              <p key={i} className="break-words">{line}</p>
            ))}
          </div>
          <p className="font-romance text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-valentine-wine text-center mt-6 sm:mt-8 break-words px-2 md:whitespace-nowrap">
            ❤️ I LOVE YOU!!! 🌹
          </p>
        </div>
      </main>
    );
  }

  if (showPrank) {
    const step = PRANK_STEPS[prankIndex];
    return (
      <main className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col items-center justify-center p-4 sm:p-6 bg-neutral-900">
        <div className="animate-fade-in flex flex-col items-center gap-4 sm:gap-6 w-full max-w-md">
          <div className="relative w-full min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
            <Image
              key={prankIndex}
              src={step.src}
              alt=""
              fill
              className="object-contain"
              priority
              unoptimized={!!step.external}
              sizes="(max-width: 768px) 100vw, 28rem"
            />
          </div>
          <p className="text-white font-semibold text-base text-lg text-center">
            {step.buttonText}
          </p>
          <button
            type="button"
            onClick={onPrankContinue}
            className="cursor-pointer min-h-[48px] min-w-[200px] sm:min-w-0 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-rose-500 text-white font-semibold text-base sm:text-lg md:text-xl hover:bg-rose-600 active:scale-95 shadow-lg shadow-rose-900/30 hover:shadow-xl hover:shadow-rose-800/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:ring-offset-2 transition-all duration-200 w-full max-w-sm"
          >
            Continue
          </button>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col items-center justify-center gap-8 sm:gap-10 md:gap-12 p-4 sm:p-6 md:p-8">
        <h1 className="font-romance text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl font-bold text-valentine-wine text-center leading-tight max-w-lg px-2 break-words">
          {userName}, will you be my Valentine?
        </h1>

        <div className="relative flex items-center justify-center gap-3 sm:gap-4 min-h-[52px] w-full max-w-sm px-2">
          <button
            type="button"
            onClick={onYes}
            className="cursor-pointer min-h-[48px] min-w-[80px] flex-1 max-w-[140px] sm:max-w-none sm:flex-none px-6 sm:px-10 py-3.5 sm:py-4 rounded-full bg-valentine-rose text-white font-semibold text-base sm:text-lg shadow-lg shadow-rose-300/50 hover:bg-valentine-wine hover:shadow-rose-400/40 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:ring-offset-2 transition-all duration-300 hover:scale-105"
          >
            YES
          </button>
          {noButtonRunning ? (
            <div
              className="min-h-[48px] min-w-[80px] px-6 sm:px-10 py-3.5 sm:py-4 rounded-full border-2 border-transparent invisible"
              aria-hidden
            />
          ) : (
            <button
              ref={noButtonRef}
              type="button"
              onMouseEnter={startNoButtonRunning}
              onTouchStart={startNoButtonRunning}
              className="cursor-pointer min-h-[48px] min-w-[80px] px-6 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white/90 text-rose-800 font-semibold text-base sm:text-lg shadow-md border-2 border-rose-200 hover:border-rose-300 hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300 focus-visible:ring-offset-2 transition-all select-none"
            >
              NO
            </button>
          )}
          {noButtonRunning && (
            <button
              type="button"
              onTouchStart={runAway}
              className="fixed cursor-pointer min-h-[48px] min-w-[80px] px-6 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white/90 text-rose-800 font-semibold text-base sm:text-lg shadow-md border-2 border-rose-200 hover:border-rose-300 hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300 focus-visible:ring-offset-2 transition-all select-none"
              style={{
                left: `${noPosition.left}%`,
                top: `${noPosition.top}%`,
                transform: "translate(-50%, -50%)",
                transition:
                  "left 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            >
              NO
            </button>
          )}
        </div>
        <p className="text-rose-600/80 text-xs sm:text-sm mt-1 sm:mt-2">Tap a button to answer</p>
      </main>

      {transitioning && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pink-50/95 pointer-events-none overflow-hidden"
          aria-hidden
        >
          {/* Shower of falling hearts */}
          {showerHearts.map(({ id, left, delay, duration, size, char }) => (
            <span
              key={id}
              className="absolute text-rose-400 animate-heart-fall"
              style={{
                left: `${left}%`,
                top: -30,
                fontSize: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            >
              {char}
            </span>
          ))}
          {/* Center zoom heart */}
          <span className="relative z-10 text-6xl sm:text-7xl md:text-8xl text-valentine-rose animate-heart-zoom-in">
            ❤
          </span>
        </div>
      )}
    </>
  );
}
