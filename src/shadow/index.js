import { isMobile } from "react-device-detect";
import Home from "./pages/home.js";
import { useAuth } from "../utils/auth.js";
import Loader from "./layouts/loader.js";
import Mobile from "./layouts/mobile.js";
import Error from "./layouts/error.js";
import { useEffect, useState } from "react";
import OnImagesLoaded from "react-on-images-loaded";
import Footer from "./layouts/footer.js";
import Header from "./layouts/header.js";
import toast, { useToasterStore } from "react-hot-toast";
import utils from "../utils/utils.js";
import Send from "./pages/send.js";
import Popular from "./pages/popular.js";

const Bucksh0t = () => {
  const [loaded, setLoaded] = useState(false);
  const { auth } = useAuth();
  const [isLandscape, setIsLandscape] = useState(false);
  const { toasts } = useToasterStore();

  useEffect(() => {
    const handleOrientationChange = () => {
      setIsLandscape(window.matchMedia("(orientation: landscape)").matches);
    };

    window.addEventListener("resize", handleOrientationChange);
    handleOrientationChange();

    return () => window.removeEventListener("resize", handleOrientationChange);
  }, []);

  useEffect(() => {
    toasts
      .filter((tt) => tt.visible)
      .filter((_, i) => i >= 3)
      .forEach((tt) => toast.dismiss(tt.id));
  }, [toasts]);

  return !isMobile ? (
    <>
      {!loaded && (
        <Loader loaded={loaded} setLoaded={setLoaded} timeout={5000} />
      )}
      <div className={`${!loaded && "hidden"}`}>
        <Mobile platform={window?.Telegram?.WebApp?.platform} />
      </div>
    </>
  ) : isLandscape ? (
  <div className="relative w-full h-screen overflow-hidden flex items-center justify-center select-none">
    <div className="absolute inset-0 bg-[#020008]" />
    <div
      className="absolute w-[550px] h-[550px] rounded-full blur-[150px] opacity-30"
      style={{
        background: "#EC4899",
        top: "-100px",
        left: "-80px",
      }}
    />
    <div
      className="absolute w-[500px] h-[500px] rounded-full blur-[170px] opacity-25"
      style={{
        background: "#A855F7",
        bottom: "-120px",
        right: "-100px",
      }}
    />
    <div
      className="absolute w-[650px] h-[650px] rounded-full blur-[180px] opacity-20"
      style={{
        background: "#FB7185",
        top: "220px",
        left: "50%",
        transform: "translateX(-50%)",
      }}
    />
    <div className="absolute inset-0 bg-[rgba(0,0,0,0.65)] backdrop-blur-2xl" />

    <div className="relative z-10 flex flex-col items-center text-center px-6">

      <div
        className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6
                   bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]
                   shadow-[0_0_35px_rgba(236,72,153,0.35)] backdrop-blur-xl"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-[#E879F9]"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.8"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7m0 0l3-3m-3 3l3 3"
          />
        </svg>
      </div>

      <h1
        className="text-2xl font-extrabold mb-2 text-transparent bg-clip-text
                   bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                   drop-shadow-[0_0_18px_rgba(236,72,153,0.55)]"
      >
        Telefonu Dik Tut
      </h1>

      <p className="text-white/70 text-sm leading-relaxed max-w-xs">
        Bu platform dik kullanım için tasarlanmıştır.
        Lütfen cihazınızı dikey konuma getiriniz.
      </p>

    </div>
  </div>

  ) : auth?.status === "connecting" ? (
    <>
      <Loader loaded={loaded} setLoaded={setLoaded} />
    </>
  ) : auth?.status === "connected" ? (
    (!loaded) ? (
        <Loader loaded={loaded} setLoaded={setLoaded} />
      )
    :
    <>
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

      <div
        style={{ zIndex: 2 }}
        className={`${!loaded && "hidden"} relative min-h-screen flex flex-col text-white`}
      >
        <Header />

        <main className="pt-4" style={{ minHeight: "calc(100vh - 80px)" }}>
          <Home />
          <Send />
          <Popular />
        </main>

        <Footer />
      </div>
    </>
  ) : (
    <Error />
  );
};

export default Bucksh0t;
