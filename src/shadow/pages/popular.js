import React, { useEffect, useState, useRef } from "react";
import { useAuth } from "../../utils/auth";
import utils from "../../utils/utils";

export default function Home() {
  const { auth, send } = useAuth();

  const [popular, setPopular] = useState([]);
  const [feed, setFeed] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);

  const PAGE_SIZE = 10;

  useEffect(() => {
    if (!auth?.popular) return;

    setPopular(auth.popular);
    setFeed(auth.popular.slice(0, PAGE_SIZE));
    setHasMore(auth.popular.length > PAGE_SIZE);
  }, [auth?.popular]);

  useEffect(() => {
    setInitialLoading(false);
  }, []);

  function loadMore() {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);

    setTimeout(() => {
      const current = feed.length;
      const next = popular.slice(current, current + PAGE_SIZE);

      if (next.length === 0) {
        setHasMore(false);
        setLoadingMore(false);
        return;
      }

      setFeed((prev) => [...prev, ...next]);
      setLoadingMore(false);
    }, 1000);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [feed, hasMore]);

  return (
    <div
      className={`${auth?.page !== 5 && "hidden"} w-full flex justify-center px-3 pb-4`}
      style={{ minHeight: "calc(100vh - 140px)" }}
    >
      <section className="relative w-full max-w-xl mt-4">
        <h1
          className="text-center text-3xl font-extrabold mb-4 text-transparent bg-clip-text
                     bg-gradient-to-r from-[#FB7185] via-[#E879F9] to-[#A855F7]
                     drop-shadow-[0_0_18px_rgba(236,72,153,0.55)]"
        >
          Popüler İtiraflar
        </h1>

        <div
          className="relative backdrop-blur-2xl bg-[rgba(0,0,0,0.35)]
                     border border-[rgba(255,255,255,0.08)] rounded-2xl
                     shadow-[0_0_60px_rgba(0,0,0,0.85)] h-[72vh] overflow-hidden"
        >
          <div className="h-full overflow-y-auto custom-scroll">

            {initialLoading && (
                <div className="flex justify-center items-center mt-10 gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#E879F9] animate-ping"></span>
                    <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping [animation-delay:0.15s]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#FB7185] animate-ping [animation-delay:0.3s]"></span>
                </div>
            )}

            <div className="flex flex-col space-y-5">
              {feed.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl
                             bg-[rgba(255,255,255,0.04)]
                             border border-[rgba(255,255,255,0.12)]
                             shadow-[0_0_25px_rgba(0,0,0,0.45)]
                             hover:border-[rgba(244,114,182,0.55)]
                             hover:shadow-[0_0_35px_rgba(236,72,153,0.35)]
                             transition-all animate-neonFadeUp"
                >
                  <p className="text-[#F9FAFB] text-[15px] leading-relaxed mb-4">
                    {item?.content}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-[#E5E7EB]/60 mb-3">
                    <span>{utils.randomViews(index + 1)} görüntülenme</span>
                    <span>
                        {utils.timeAgo(item?.date)}
                    </span>
                  </div>

                  <div className="flex items-center gap-5">
                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[#34D399]
                                 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]
                                 hover:border-[#34D399] hover:bg-[rgba(34,197,94,0.1)] transition"
                        onClick={() => {
                            send({ type: "like", id: item?.id });
                        }}
                    >
                      ▲ <span className="text-[12px]">{item?.likes}</span>
                    </button>

                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[#FB7185]
                                 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]
                                 hover:border-[#FB7185] hover:bg-[rgba(251,113,133,0.1)] transition"
                        onClick={() => {
                            send({ type: "dislike", id: item?.id });
                        }}
                    >
                      ▼ <span className="text-[12px]">{item?.dislikes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {hasMore && (
              <div ref={loaderRef} className="py-6 text-center text-[#A855F7] opacity-70 mb-12">
                <div ref={loaderRef} className="flex justify-center items-center mt-2 gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#E879F9] animate-ping"></span>
                  <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping [animation-delay:0.15s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#FB7185] animate-ping [animation-delay:0.3s]"></span>
                </div>
              </div>
            )}

            {!hasMore && (
              <div className="py-6 text-center text-[#A855F7] opacity-50 text-xs mb-12">
                Hepsi bu kadar.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}