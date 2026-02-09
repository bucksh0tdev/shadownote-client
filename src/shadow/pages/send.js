import React, { useState } from "react";
import { useAuth } from "../../utils/auth";

export default function Send() {
  const { auth, send } = useAuth();
  const [text, setText] = useState("");
  const maxLength = 600;

  const remaining = maxLength - text.length;
  const isOver = remaining < 0;
  const isEmpty = text.trim().length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmpty || isOver) return;

    send({ type: "send", content: text });
    setText("");
  };

  return (
    <div
      className={`${auth?.page !== 12 && "hidden"} w-full flex justify-center px-3 pb-4`}
      style={{ minHeight: "calc(100vh - 140px)" }}
    >
      <section className="relative w-full max-w-xl mt-4">
        <h1
          className="text-center text-3xl font-extrabold mb-4 text-transparent bg-clip-text
                     bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                     drop-shadow-[0_0_18px_rgba(236,72,153,0.55)]"
        >
          Yeni İtiraf Yaz
        </h1>

        <form
          onSubmit={handleSubmit}
          className="relative backdrop-blur-2xl bg-[rgba(0,0,0,0.35)]
                     border border-[rgba(255,255,255,0.08)] rounded-2xl
                     shadow-[0_0_60px_rgba(0,0,0,0.85)] p-5 flex flex-col gap-4"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                       bg-[rgba(0,0,0,0.6)]
                       border border-[rgba(244,114,182,0.45)]
                       uppercase tracking-[0.18em] text-[10px] text-[#F9FAFB]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
            </span>
            ShadowNote Canlı Anonim İtiraf
          </div>

          <p className="text-[13px] text-[#E5E7EB]/80 leading-relaxed">
            İsim, soyisim, sınıf yazarken{" "}
            <span className="text-[#E879F9] font-medium">
              saygı sınırını aşmadan
            </span>{" "}
            yazmaya dikkat et. Gerekirse içerik kısmen sansürlenir veya
            yayınlanmaz.
          </p>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={maxLength + 50}
              rows={6}
              placeholder="İtirafını buraya yaz..."
              className="w-full resize-none rounded-2xl bg-[rgba(0,0,0,0.65)]
                         border border-[rgba(255,255,255,0.12)]
                         focus:border-[rgba(244,114,182,0.75)]
                         focus:outline-none
                         text-[14px] text-[#F9FAFB]
                         placeholder:text-[#9CA3AF]
                         px-4 py-3
                         shadow-[0_0_25px_rgba(0,0,0,0.7)]"
            />

            <div className="mt-1 flex items-center justify-between text-[11px]">
              <span className="text-[#A855F7]/80">
                En fazla{" "}
                <span className="font-semibold text-[#E5E7EB]">
                  {maxLength}
                </span>{" "}
                karakter önerilir.
              </span>
              <span
                className={
                  isOver
                    ? "text-[#FB7185]"
                    : remaining < 40
                    ? "text-[#FBBF24]"
                    : "text-[#9CA3AF]"
                }
              >
                {remaining} karakter kaldı
              </span>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="flex flex-col text-[11px] text-[#9CA3AF]">
              <span>🚫 Küfürler ve ağır hakaretler sansürlenebilir.</span>
              <span className="text-[#A855F7]">
                ✅ Gönderdiğin her şey anonim kalır.
              </span>
            </div>

            <button
              type="submit"
              disabled={isEmpty || isOver}
              className={`px-5 py-2 rounded-2xl text-[13px] font-semibold
                         bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#6366F1]
                         text-white shadow-[0_0_24px_rgba(236,72,153,0.65)]
                         hover:brightness-110 active:scale-95
                         transition-all
                         ${
                           (isEmpty || isOver) &&
                           "opacity-50 cursor-not-allowed hover:brightness-100 active:scale-100"
                         }`}
            >
              Gönder
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
