import React from "react";
import { FaBacteria, FaSafari, FaWordpress } from "react-icons/fa";
import { useAuth } from "../../utils/auth";
import config from "../../config";

export default function Header() {
  const { auth } = useAuth();
  const formattedCount = new Intl.NumberFormat("tr-TR").format(auth?.onlines);


  return (
    <header
      className="sticky top-0 z-50 w-full h-16 backdrop-blur-xl px-4
                 bg-[rgba(0,0,0,0.78)] border-b border-[rgba(255,255,255,0.10)]
                 shadow-[0_10px_40px_rgba(0,0,0,0.85)]"
    >
      <div className="max-w-5xl mx-auto w-full h-full flex items-center">
        <div className="flex-1 min-w-0 flex items-center justify-start">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-default
                       bg-[rgba(255,255,255,0.04)] border border-[rgba(244,114,182,0.45)]
                       shadow-[0_0_20px_rgba(236,72,153,0.35)] min-w-0 flex-shrink"
          >
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
            </span>

            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#E5E7EB]/70 truncate">
                Canlı
              </span>
              <span className="text-[10px] font-medium text-[#F9FAFB] truncate">
                {formattedCount} çevrimiçi
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col items-center justify-center px-1">
          <div
            className="text-[22px] md:text-[24px] text-center font-extrabold tracking-tight
                       text-transparent bg-clip-text
                       bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                       drop-shadow-[0_0_18px_rgba(236,72,153,0.65)] truncate"
          >
            ShadowNote
          </div>
          <div className="text-[10px] text-[#A855F7] text-center mt-0.5 tracking-[0.18em] uppercase truncate">
            canlı anonim itiraf
          </div>
        </div>

        <div className="flex-1 min-w-0 flex items-center justify-end">
          <button
            onClick={() =>
              window.open(config.instagram, "_blank")
            }
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
                       bg-[rgba(255,255,255,0.04)] border border-[rgba(244,114,182,0.45)]
                       shadow-[0_0_20px_rgba(236,72,153,0.35)] flex-shrink"
          >
            <span
              className="h-4 w-4 rounded-full flex items-center justify-center
                         bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4]"
            >
              <FaBacteria size={12} />
            </span>

            <span className="text-[10px] font-medium text-[#F9FAFB] uppercase tracking-wider">
              Takip
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
