import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// ─────────────────────────────────────────────────────────────
//  Upload your intro video to:
//    artifacts/sujal-portfolio/public/intro.mp4
//  Then this component will auto-play it as the hero background.
// ─────────────────────────────────────────────────────────────
const VIDEO_SRC = "/intro.mp4";

const TypewriterText = () => {
  const texts = ["I Edit Videos.", "I Create Reels.", "I Make Cinematic Cuts."];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span style={{ color: "#00DBDE", fontWeight: 700, display: "inline-block", minWidth: "200px" }}>
      {texts[index]}
    </span>
  );
};

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    // Force muted + play explicitly — some browsers ignore the
    // autoPlay/muted JSX attributes on first paint.
    v.muted = true;
    v.play().catch(() => {
      /* autoplay blocked — user can still tap play controls */
    });
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* ── Background video ── */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        autoPlay
        loop
        muted          // must start muted for autoplay to work on mobile
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
        onLoadedData={() => setVideoLoaded(true)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: videoLoaded ? 1 : 0,
          transition: "opacity 1s ease",
        }}
      />

      {/* ── Dark overlay so text stays readable ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(5,8,22,0.92) 0%, rgba(5,8,22,0.7) 50%, rgba(5,8,22,0.5) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Fallback dark bg while video loads ── */}
      {!videoLoaded && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, #050816 0%, #151030 50%, #0d0b1e 100%)",
          }}
        />
      )}

      {/* ── Hero text content ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "100px 20px 0",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "16px",
          boxSizing: "border-box",
        }}
      >
        {/* Vertical accent line */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "20px", flexShrink: 0 }}>
          <div
            style={{
              width: "18px",
              height: "18px",
              minWidth: "18px",
              borderRadius: "50%",
              background: "#915EFF",
              boxShadow: "0 0 10px #915EFF",
            }}
          />
          <div
            style={{
              width: "4px",
              height: "clamp(140px, 30vh, 320px)",
              background: "linear-gradient(to bottom, #804dee, rgba(60,51,80,0))",
            }}
          />
        </div>

        <div style={{ minWidth: 0, flex: 1 }}>
          <h1
            style={{
              fontWeight: 900,
              color: "#fff",
              fontSize: "clamp(30px, 7.5vw, 80px)",
              lineHeight: 1.15,
              marginTop: "4px",
              marginBottom: "10px",
              wordBreak: "break-word",
            }}
          >
            Hi, I'm <span style={{ color: "#915EFF" }}>Sujal</span>
          </h1>
          <p style={{ fontWeight: 500, fontSize: "clamp(15px, 3.2vw, 26px)", color: "#fff", marginBottom: "0", lineHeight: 1.4 }}>
            <TypewriterText />
            <br />
            <span style={{ fontSize: "clamp(13px, 2.6vw, 22px)", color: "#e2e0f0" }}>
              A video editor crafting cinematic stories.
            </span>
          </p>

          {/* Edited-with app logos strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "28px",
              alignItems: "center",
            }}
          >
            <span style={{ color: "#aaa6c3", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1.5px", marginRight: "4px" }}>
              Edited with
            </span>
            {[
              { label: "C", name: "CapCut", color: "#ffffff" },
              { label: "AM", name: "Alight Motion", color: "#00FF88" },
              { label: "Pr", name: "Premiere Pro", color: "#9999FF" },
              { label: "Ae", name: "After Effects", color: "#915EFF" },
            ].map((app) => (
              <div
                key={app.name}
                title={app.name}
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid ${app.color}66`,
                  color: app.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 800,
                  backdropFilter: "blur(6px)",
                }}
              >
                {app.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mute/unmute button ── */}
      <button
        onClick={toggleMute}
        style={{
          position: "absolute",
          top: "80px",
          right: "24px",
          zIndex: 10,
          background: "rgba(145,94,255,0.25)",
          border: "1px solid rgba(145,94,255,0.5)",
          borderRadius: "50%",
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "#fff",
          backdropFilter: "blur(8px)",
          transition: "background 0.2s",
        }}
        title={muted ? "Unmute" : "Mute"}
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* ── Scroll indicator ── */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <a href="#about">
          <div
            style={{
              width: "35px",
              height: "64px",
              borderRadius: "24px",
              border: "4px solid #aaa6c3",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              padding: "8px",
            }}
          >
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#aaa6c3",
              }}
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
