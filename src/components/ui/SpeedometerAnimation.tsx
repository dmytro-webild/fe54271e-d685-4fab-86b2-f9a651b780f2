"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Gauge, Zap, ShieldCheck, Flame } from "lucide-react";

interface SpeedometerProps {
  initialSpeed?: number;
  className?: string;
}

export default function SpeedometerAnimation({ initialSpeed = 85, className = "" }: SpeedometerProps) {
  const reduce = useReducedMotion();
  const [speed, setSpeed] = useState(0);
  const [isRevving, setIsRevving] = useState(false);
  const [rpm, setRpm] = useState(1.2);
  const revTimerRef = useRef<number | null>(null);

  // Initial animation entrance: sweep to target speed
  useEffect(() => {
    if (reduce) {
      setSpeed(initialSpeed);
      setRpm(3.5);
      return;
    }

    const timer = setTimeout(() => {
      setSpeed(initialSpeed);
      setRpm(3.8);
    }, 400);

    return () => clearTimeout(timer);
  }, [initialSpeed, reduce]);

  // Micro idle vibration
  useEffect(() => {
    if (reduce || isRevving) return;

    const interval = setInterval(() => {
      setSpeed(() => {
        const jitter = (Math.random() - 0.5) * 2.5;
        return Math.min(140, Math.max(0, initialSpeed + jitter));
      });
      setRpm(() => {
        const jitter = (Math.random() - 0.5) * 0.15;
        return Math.min(8, Math.max(0.8, 3.8 + jitter));
      });
    }, 180);

    return () => clearInterval(interval);
  }, [initialSpeed, isRevving, reduce]);

  // Handle Rev Engine action
  const handleRevStart = () => {
    setIsRevving(true);
    let currentSpeed = speed;
    let currentRpm = rpm;

    if (revTimerRef.current) clearInterval(revTimerRef.current);

    revTimerRef.current = window.setInterval(() => {
      currentSpeed = Math.min(140, currentSpeed + 4.5);
      currentRpm = Math.min(7.8, currentRpm + 0.35);
      setSpeed(currentSpeed);
      setRpm(currentRpm);
    }, 30);
  };

  const handleRevEnd = () => {
    setIsRevving(false);
    if (revTimerRef.current) clearInterval(revTimerRef.current);

    let currentSpeed = speed;
    let currentRpm = rpm;

    revTimerRef.current = window.setInterval(() => {
      currentSpeed = Math.max(initialSpeed, currentSpeed - 3.5);
      currentRpm = Math.max(3.8, currentRpm - 0.25);
      setSpeed(currentSpeed);
      setRpm(currentRpm);

      if (currentSpeed <= initialSpeed) {
        if (revTimerRef.current) clearInterval(revTimerRef.current);
      }
    }, 30);
  };

  // Speedometer math
  // Gauge spans 240 degrees total (-120deg to +120deg)
  // 0 MPH -> -120deg, 140 MPH -> +120deg
  const speedAngle = -120 + (speed / 140) * 240;

  // Generate tick marks
  const ticks = Array.from({ length: 15 }, (_, i) => {
    const value = i * 10;
    const angle = -120 + (value / 140) * 240;
    const isMajor = i % 2 === 0;
    return { value, angle, isMajor };
  });

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* Outer Metallic Bezel */}
      <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-square rounded-full p-4 bg-gradient-to-b from-neutral-800 via-neutral-900 to-black border-2 border-amber-500/30 shadow-[0_0_45px_rgba(212,175,55,0.15)] flex items-center justify-center select-none overflow-hidden">
        
        {/* Subtle grid pattern background inside gauge */}
        <div className="absolute inset-2 rounded-full bg-[#080b10] border border-neutral-800 shadow-inner flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Carbon Fiber ring effect */}
          <div className="absolute inset-4 rounded-full border border-neutral-800/80 bg-gradient-to-tr from-black/80 via-neutral-950 to-neutral-900/90" />

          {/* Redline arc (100 to 140 MPH zone) */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke="#ef4444"
              strokeWidth="5"
              strokeDasharray="50 400"
              strokeDashoffset="-210"
              className="opacity-70"
            />
            {/* Primary Gold Arc */}
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke="#d4af37"
              strokeWidth="2"
              strokeDasharray="210 400"
              strokeDashoffset="-60"
              className="opacity-40"
            />
          </svg>

          {/* Ticks and Labels */}
          <div className="absolute inset-0 flex items-center justify-center">
            {ticks.map(({ value, angle, isMajor }) => {
              const rad = (angle - 90) * (Math.PI / 180);
              const rTick = 122;
              const x = Math.cos(rad) * rTick;
              const y = Math.sin(rad) * rTick;

              const rText = 98;
              const xText = Math.cos(rad) * rText;
              const yText = Math.sin(rad) * rText;

              return (
                <div key={value} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Tick Line */}
                  <div
                    className={`absolute origin-bottom ${
                      isMajor
                        ? value >= 100
                          ? "w-[3px] h-3.5 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                          : "w-[2.5px] h-3.5 bg-amber-400 shadow-[0_0_6px_rgba(212,175,55,0.6)]"
                        : "w-[1px] h-2 bg-neutral-600"
                    }`}
                    style={{
                      transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`,
                    }}
                  />
                  {/* Number label for major ticks */}
                  {isMajor && (
                    <span
                      className={`absolute text-[11px] font-mono font-bold tracking-tight ${
                        value >= 100 ? "text-red-400" : "text-neutral-300"
                      }`}
                      style={{
                        transform: `translate(${xText}px, ${yText}px)`,
                      }}
                    >
                      {value}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Center Brand Text */}
          <div className="absolute top-[28%] flex flex-col items-center pointer-events-none z-10 text-center">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-amber-500/90 flex items-center gap-1">
              <Gauge className="w-3 h-3" /> MAJOR QUEENS
            </span>
            <span className="text-[9px] tracking-wider text-neutral-400 font-mono mt-0.5">
              PRECISION CRAFTSMANSHIP
            </span>
          </div>

          {/* Digital Odometer & Status Display */}
          <div className="absolute bottom-[22%] flex flex-col items-center z-10">
            {/* Speed readout */}
            <div className="bg-black/80 border border-neutral-800 rounded px-3 py-1 flex items-baseline gap-1.5 shadow-inner">
              <span className="font-mono text-2xl font-black tracking-wider text-amber-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">
                {Math.round(speed)}
              </span>
              <span className="text-[10px] font-mono font-semibold uppercase text-neutral-400">MPH</span>
            </div>

            {/* Odometer readout */}
            <div className="mt-1.5 flex items-center gap-2 text-[9px] font-mono text-neutral-400 bg-neutral-900/90 border border-neutral-800 px-2.5 py-0.5 rounded-full">
              <span className="text-amber-400/80 font-bold">ODO: 020480</span>
              <span className="text-neutral-600">•</span>
              <span className="text-emerald-400 flex items-center gap-0.5">
                <ShieldCheck className="w-2.5 h-2.5" /> FACTORY GRADE
              </span>
            </div>
          </div>

          {/* Animated Speedometer Needle */}
          <motion.div
            className="absolute z-20 w-1.5 h-[125px] origin-bottom pointer-events-none flex flex-col items-center"
            style={{
              bottom: "50%",
              left: "calc(50% - 3px)",
            }}
            animate={{ rotate: speedAngle }}
            transition={{
              type: "spring",
              stiffness: isRevving ? 180 : 70,
              damping: isRevving ? 12 : 14,
            }}
          >
            {/* Needle Tip Glow */}
            <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
            {/* Main Needle Body */}
            <div className="w-1 flex-1 bg-gradient-to-t from-amber-500 via-red-500 to-red-600 rounded-t-full shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          </motion.div>

          {/* Center Hub Cap */}
          <div className="absolute z-30 w-8 h-8 rounded-full bg-gradient-to-b from-neutral-600 via-neutral-800 to-black border border-neutral-500 shadow-md flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-300 shadow-[0_0_6px_rgba(212,175,55,0.8)]" />
          </div>

          {/* Engine Rev Redline Indicator Glow */}
          {isRevving && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.2, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
              className="absolute inset-0 rounded-full bg-red-500/10 pointer-events-none"
            />
          )}
        </div>
      </div>

      {/* Interactive Controls below Speedometer */}
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onMouseDown={handleRevStart}
          onMouseUp={handleRevEnd}
          onMouseLeave={handleRevEnd}
          onTouchStart={handleRevStart}
          onTouchEnd={handleRevEnd}
          className="group relative px-5 py-2.5 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.7)] active:scale-95 transition-all cursor-pointer"
        >
          <Flame className={`w-4 h-4 transition-transform ${isRevving ? "scale-125 text-red-950 animate-bounce" : ""}`} />
          <span>{isRevving ? "REVVING ENGINE..." : "HOLD TO REV ENGINE"}</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-400 bg-neutral-900/80 border border-neutral-800 px-3 py-2 rounded">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>RPM: {(rpm).toFixed(1)}k</span>
        </div>
      </div>
    </div>
  );
}
