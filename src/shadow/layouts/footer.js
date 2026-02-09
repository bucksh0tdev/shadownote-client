import React from "react";
import { useAuth } from "../../utils/auth";
import { FaHome } from "react-icons/fa";
import { PiLightningFill } from "react-icons/pi";
import { LuSparkles } from "react-icons/lu";


export default function Footer() {
  const { auth, setAuth } = useAuth();

  const items = [
    { page: 0, label: "Akış", icon: <FaHome size={22} /> },
    { page: 5, label: "Popüler", icon: <LuSparkles size={22} /> },
    { page: 12, label: "Gönder", icon: <PiLightningFill size={22} /> },
  ];

  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 select-none">
      <div
        className="max-w-xl mx-auto w-full h-[62px]
                   bg-[rgba(0,0,0,0.55)] backdrop-blur-xl
                   border-t border-[rgba(255,255,255,0.12)]
                   shadow-[0_-8px_25px_rgba(0,0,0,0.7)]
                   flex items-center justify-around
                   rounded-t-3xl px-4"
      >
        {items.map(({ page, label, icon }) => {
          const active = auth?.page === page;

          return (
            <button
              key={page}
              onClick={() => setAuth((old) => ({ ...old, page }))}
              className={`relative flex flex-col items-center gap-1 transition-all duration-200
                ${active
                  ? "text-[#E879F9] scale-110 drop-shadow-[0_0_14px_rgba(232,121,249,0.9)]"
                  : "text-[#E5E7EB]/60 hover:text-[#F9FAFB] hover:scale-105"}`}
            >
              {icon}

              <span
                className={`text-[9px] tracking-wide font-medium uppercase
                  ${active ? "text-[#F9FAFB]" : "text-[#E5E7EB]/60"}`}
              >
                {label}
              </span>

              {active && (
                <div
                  className="absolute -bottom-2 w-8 h-8 rounded-full
                             bg-[rgba(232,121,249,0.25)] blur-xl"
                />
              )}
            </button>
          );
        })}
      </div>
    </footer>
  );
}
