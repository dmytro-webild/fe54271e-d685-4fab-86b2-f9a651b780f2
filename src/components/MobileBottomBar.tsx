"use client";

import { Phone, Navigation } from "lucide-react";

export default function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0d1117]/95 backdrop-blur-md border-t border-[#21252b] p-3 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
        {/* Call (718) 693-9913 */}
        <a
          href="tel:+17186939913"
          className="flex items-center justify-center gap-2 py-3 px-3 rounded bg-amber-500 active:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(212,175,55,0.4)] active:scale-98 transition-all"
        >
          <Phone className="w-4 h-4 fill-current shrink-0" />
          <span className="truncate">Call (718) 693-9913</span>
        </a>

        {/* Directions */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-3 rounded bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-600 border border-neutral-700 text-amber-400 font-extrabold text-xs uppercase tracking-wider active:scale-98 transition-all"
        >
          <Navigation className="w-4 h-4 shrink-0 text-amber-400" />
          <span className="truncate">Directions</span>
        </a>
      </div>
    </div>
  );
}
