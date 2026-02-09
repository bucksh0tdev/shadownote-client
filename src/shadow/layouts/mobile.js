const Mobile = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center text-center select-none overflow-hidden">

      <div className="absolute inset-0 bg-[#020008]" />

      <div
        className="absolute w-[550px] h-[550px] rounded-full blur-[150px] opacity-30"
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
          bottom: "-200px",
          right: "-140px",
        }}
      />

      <div
        className="absolute w-[650px] h-[650px] rounded-full blur-[180px] opacity-20"
        style={{
          background: "#FB7185",
          top: "200px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="absolute inset-0 bg-[rgba(0,0,0,0.55)] backdrop-blur-2xl" />

      <div className="relative z-10 flex flex-col items-center px-8">

        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6
                     bg-[rgba(255,255,255,0.05)]
                     border border-[rgba(255,255,255,0.12)]
                     shadow-[0_0_35px_rgba(236,72,153,0.35)]
                     backdrop-blur-xl"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 text-[#E879F9]"
            viewBox="0 0 24 24"
            strokeWidth="1.6"
            stroke="currentColor"
            fill="none"
          >
            <rect
              x="7"
              y="3"
              width="10"
              height="18"
              rx="2.2"
              strokeLinecap="round"
            />
            <line x1="12" y1="17" x2="12" y2="17.01" strokeWidth="2" />
          </svg>
        </div>

        <h1
          className="text-3xl font-extrabold mb-3 text-transparent bg-clip-text
                     bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                     drop-shadow-[0_0_20px_rgba(236,72,153,0.55)]"
        >
          Sadece Mobil Cihazlar İçin
        </h1>

        <p className="text-white/70 text-sm max-w-sm leading-relaxed">
          Bu platform mobil cihazlar için optimize edilmiştir.
          Lütfen bir telefondan giriş yapınız.
        </p>
      </div>
    </div>
  );
};

export default Mobile;
