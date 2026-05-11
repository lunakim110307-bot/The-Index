import React, { useEffect, useMemo, useRef, useState } from "react";

export default function TheIndex() {
  const actions = [
    "Observe",
    "Monitor",
    "Open",
    "Close",
    "Touch",
    "Count",
    "Avoid",
    "Track",
    "Follow",
    "Protect",
    "Ignore",
    "Watch",
    "Locate",
    "Scan",
    "Memorize",
    "Face",
    "Maintain",
    "Secure",
    "Hide",
    "Approach"
  ];

  const targets = [
    "the nearest doorway",
    "every reflection",
    "all nearby sounds",
    "the next shadow",
    "the nearest exit",
    "your surroundings",
    "the next stranger",
    "every passing vehicle",
    "all visible clocks",
    "your breathing",
    "the nearest hallway",
    "every electronic screen",
    "your left hand",
    "all red objects",
    "the nearest dark corner",
    "the floor beneath you",
    "the nearest light source",
    "the next voice you hear",
    "every mirror",
    "the nearest window"
  ];

  const conditions = [
    "before midnight",
    "without hesitation",
    "while remaining silent",
    "without explanation",
    "until further notice",
    "before the next signal",
    "while avoiding eye contact",
    "as though monitored",
    "before speaking again",
    "without using your dominant hand",
    "while standing perfectly still",
    "before checking your phone",
    "for exactly 11 seconds",
    "without blinking",
    "before entering another room",
    "as if under surveillance",
    "before sitting down",
    "while maintaining posture",
    "before the next directive",
    "while listening carefully"
  ];

  const generatedDirectives = useMemo(() => {
    return Array.from({ length: 15000 }, () => {
      const action = actions[Math.floor(Math.random() * actions.length)];
      const target = targets[Math.floor(Math.random() * targets.length)];
      const condition =
        conditions[Math.floor(Math.random() * conditions.length)];

      return `[ ${action} ${target} ${condition} ]`;
    });
  }, []);

  const [displayedText, setDisplayedText] = useState("");
  const [currentDirective, setCurrentDirective] = useState("");

  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  const stopBeep = () => {
    if (!audioRef.current) return;

    try {
      const { osc1, osc2, gate, audioContext } = audioRef.current;

      osc1.stop();
      osc2.stop();
      gate.stop();

      audioContext.close();
    } catch (error) {
      console.log(error);
    }

    audioRef.current = null;
  };

  const startBeep = () => {
    stopBeep();

    const audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();

    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const gate = audioContext.createOscillator();

    const gain = audioContext.createGain();
    const gateGain = audioContext.createGain();

    osc1.type = "square";
    osc1.frequency.value = 1280;

    osc2.type = "sawtooth";
    osc2.frequency.value = 1320;

    gate.type = "square";
    gate.frequency.value = 14;

    gain.gain.value = 0.03;
    gateGain.gain.value = 0.5;

    osc1.connect(gain);
    osc2.connect(gain);

    gate.connect(gateGain);
    gateGain.connect(gain.gain);

    gain.connect(audioContext.destination);

    osc1.start();
    osc2.start();
    gate.start();

    audioRef.current = {
      osc1,
      osc2,
      gate,
      audioContext
    };
  };

  const triggerDirective = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    const randomDirective =
      generatedDirectives[
        Math.floor(Math.random() * generatedDirectives.length)
      ];

    setDisplayedText("");
    setCurrentDirective(randomDirective);
  };

  useEffect(() => {
    if (!currentDirective) return;

    let index = 0;

    startBeep();

    intervalRef.current = setInterval(() => {
      setDisplayedText(currentDirective.slice(0, index + 1));

      index += 1;

      if (index >= currentDirective.length) {
        clearInterval(intervalRef.current);
        stopBeep();
      }
    }, 30);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      stopBeep();
    };
  }, [currentDirective]);

  return (
    <div
      onClick={triggerDirective}
      className="w-screen h-screen bg-black overflow-hidden relative flex items-center justify-center cursor-crosshair select-none"
    >
      {/* BACKGROUND GRID */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      {/* TITLE */}
      <div
        className="absolute top-8 right-10 text-3xl md:text-4xl font-light tracking-[0.35em]"
        style={{
          color: "#D1E8FD",
          textShadow:
            "0 0 8px #D1E8FD, 0 0 16px #D1E8FD, 0 0 32px #D1E8FD"
        }}
      >
        [ The Index ]
      </div>

      {/* MAIN DIRECTIVE */}
      <div
        className="max-w-5xl px-8 text-center text-2xl md:text-5xl font-mono leading-relaxed z-10"
        style={{
          color: "white",
          textShadow:
            "0 0 8px rgba(255,255,255,0.95), 0 0 18px rgba(255,255,255,0.7)",
          minHeight: "160px"
        }}
      >
        {displayedText}
        <span className="animate-pulse text-[#D1E8FD]">▋</span>
      </div>

      {/* SYMBOL */}
      <img
        src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoQABAAPzmEuVOvKSWisAgB4CcJQBOgCH4A/vuUAAA="
        alt="Index Symbol"
        className="absolute right-10 bottom-12 w-44 md:w-52 opacity-90 pointer-events-none select-none"
        style={{
          objectFit: "contain",
          filter:
            "drop-shadow(0 0 8px #3EA6FF) drop-shadow(0 0 18px #3EA6FF) drop-shadow(0 0 34px #3EA6FF)"
        }}
      />

      {/* SCANLINE EFFECT */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(255,255,255,0.04) 3px)"
        }}
      />

      {/* FOOTER */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.4em] text-white/20 font-mono">
        CLICK ANYWHERE TO RECEIVE A DIRECTIVE
      </div>
    </div>
  );
}