import { useEffect, useRef } from "react";

const MARQUEE_ITEMS = [
  "🎉 Use code NEXTGEN10 for 10% off your first order",
  "🚀 Premium IT Services in North East India",
  "💻 50,000+ Products Available — Laptops, Mobiles & More",
  "🆔 CSC Authorised Service Centre — All Govt Services Here",
  "📋 10,000+ e-Forms — Download, Print & Apply",
  "🏦 SBI Banking Point | 📡 Airtel Payment Bank Agent",
];

export default function NextGenBanner() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);
  const posRef = useRef(0);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const speed = 0.5; // px per frame
    const halfWidth = el.scrollWidth / 2;

    const animate = () => {
      posRef.current -= speed;
      if (Math.abs(posRef.current) >= halfWidth) {
        posRef.current = 0;
      }
      el.style.transform = `translateX(${posRef.current}px)`;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div
      data-ocid="nextgen.banner"
      className="mt-16 w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        borderBottom: "2px solid",
        borderImage:
          "linear-gradient(90deg, #D4AF37, #FFD700, #FFA500, #D4AF37) 1",
        height: "52px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        zIndex: 30,
      }}
    >
      {/* Left brand mark */}
      <div
        className="flex-shrink-0 flex items-center gap-2 px-4 border-r h-full"
        style={{
          borderColor: "rgba(212,175,55,0.35)",
          background: "rgba(0,0,0,0.2)",
          minWidth: "160px",
        }}
      >
        <span className="text-lg" aria-hidden>
          ⚡
        </span>
        <span
          className="font-bold text-xs tracking-wide whitespace-nowrap"
          style={{
            background: "linear-gradient(90deg, #D4AF37, #FFD700, #FFA500)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          NextGen IT Hub
        </span>
      </div>

      {/* Scrolling marquee */}
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div
          ref={marqueeRef}
          className="flex gap-0 whitespace-nowrap will-change-transform"
          style={{ display: "inline-flex" }}
        >
          {/* Duplicate items for seamless loop */}
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: marquee items are static
              key={i}
              className="inline-flex items-center text-xs font-medium px-6"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              {item}
              <span
                className="mx-4 text-sm"
                style={{ color: "rgba(212,175,55,0.5)" }}
                aria-hidden
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Right CTA */}
      <a
        href="/store"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="nextgen.banner.shop_link"
        className="flex-shrink-0 flex items-center gap-1 px-4 h-full border-l transition-all hover:bg-white/10"
        style={{
          borderColor: "rgba(212,175,55,0.35)",
          color: "#FFD700",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.05em",
          textDecoration: "none",
          minWidth: "100px",
          justifyContent: "center",
        }}
      >
        Shop Now →
      </a>
    </div>
  );
}
