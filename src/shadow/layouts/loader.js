import { useEffect } from "react";

export default function Loader({ loaded, setLoaded }) {
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center select-none">

      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#020008]" />

        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[150px] opacity-30"
          style={{
            background: "#EC4899",
            top: "-120px",
            left: "-100px",
          }}
        />

        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[160px] opacity-25"
          style={{
            background: "#A855F7",
            top: "200px",
            right: "-120px",
          }}
        />

        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-[180px] opacity-20"
          style={{
            background: "#FB7185",
            bottom: "-220px",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
      </div>


      <div className="absolute inset-0 bg-[rgba(0,0,0,0.85)] backdrop-blur-2xl" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(236,72,153,0.18) 0%, transparent 70%)",
        }}
      />

      <div
        className={`flex flex-col items-center transition-opacity duration-500`}
      >
        <div
          className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text
                     bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                     drop-shadow-[0_0_25px_rgba(236,72,153,0.55)] mb-6"
        >
          ShadowNote
        </div>

        <div className="w-40 h-1.5 bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7] animate-loaderBar" />
        </div>

        <h2 className="text-white text-lg font-medium mb-1">
          Yükleniyor…
        </h2>
        <p className="text-white/60 text-[11px] tracking-wide">
          Sunucuya bağlanılıyor
        </p>
      </div>

      <style jsx global>{`
        body {
          overflow: hidden !important;
        }
        @keyframes loaderBar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-loaderBar {
          animation: loaderBar 1.4s infinite linear;
        }
      `}</style>
    </div>
  );
}
