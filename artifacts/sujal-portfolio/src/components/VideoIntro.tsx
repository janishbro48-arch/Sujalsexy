import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

// ─────────────────────────────────────────────
//  Drop your video file into artifacts/sujal-portfolio/public/
//  then change VIDEO_SRC to "/your-file-name.mp4"
// ─────────────────────────────────────────────
const VIDEO_SRC = "/intro.mp4"; // replace with your actual file name

const VideoIntro = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [hasVideo] = useState(() => {
    // Show placeholder if no real video is linked yet
    return VIDEO_SRC !== "/intro.mp4";
  });

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "60px 24px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "40px" }}
      >
        <p
          style={{
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: "#aaa6c3",
            marginBottom: "12px",
          }}
        >
          Meet the editor
        </p>
        <h2
          style={{
            color: "#fff",
            fontWeight: 900,
            fontSize: "clamp(32px, 6vw, 60px)",
            lineHeight: 1.1,
          }}
        >
          My Introduction.
        </h2>
      </motion.div>

      {/* Video card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          border: "1px solid rgba(145,94,255,0.3)",
          boxShadow: "0 0 40px rgba(145,94,255,0.2), 0 0 80px rgba(0,0,0,0.5)",
          background: "#0d0b1e",
          maxWidth: "860px",
          margin: "0 auto",
          aspectRatio: "16/9",
        }}
      >
        {hasVideo ? (
          /* ── Real video (shown once VIDEO_SRC is set) ── */
          <>
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              playsInline
              onEnded={() => setPlaying(false)}
            />

            {/* Overlay controls */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                background: playing
                  ? "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)"
                  : "rgba(5,8,22,0.55)",
                transition: "background 0.3s",
              }}
            >
              {/* Big play button (center) */}
              {!playing && (
                <button
                  onClick={togglePlay}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%,-50%)",
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(145,94,255,0.85)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 0 30px rgba(145,94,255,0.6)",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translate(-50%,-50%) scale(1.1)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "translate(-50%,-50%) scale(1)")}
                >
                  <Play size={28} fill="#fff" />
                </button>
              )}

              {/* Bottom toolbar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px 20px",
                }}
              >
                <button
                  onClick={togglePlay}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    borderRadius: "50%",
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "#fff",
                  }}
                >
                  {playing ? <Pause size={18} /> : <Play size={18} fill="#fff" />}
                </button>

                <button
                  onClick={toggleMute}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    borderRadius: "50%",
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "#fff",
                  }}
                >
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginLeft: "auto" }}>
                  Sujal — Video Editor
                </span>
              </div>
            </div>
          </>
        ) : (
          /* ── Placeholder (shown until video is uploaded) ── */
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
              background: "linear-gradient(135deg, #0d0b1e 0%, #151030 50%, #1a1040 100%)",
            }}
          >
            {/* Animated play ring */}
            <div style={{ position: "relative", width: "100px", height: "100px" }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "2px solid rgba(145,94,255,0.4)",
                  animation: "ping 1.5s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "12px",
                  borderRadius: "50%",
                  border: "2px solid rgba(145,94,255,0.6)",
                  animation: "ping 1.5s ease-in-out 0.3s infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "24px",
                  borderRadius: "50%",
                  background: "rgba(145,94,255,0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 20px rgba(145,94,255,0.5)",
                }}
              >
                <Play size={22} color="#fff" fill="#fff" />
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <p style={{ color: "#fff", fontWeight: 700, fontSize: "18px", margin: "0 0 8px" }}>
                Introduction Video
              </p>
              <p style={{ color: "#aaa6c3", fontSize: "14px", margin: 0 }}>
                Upload your video to&nbsp;
                <code style={{ color: "#915EFF", fontSize: "13px" }}>public/intro.mp4</code>
              </p>
            </div>

            {/* Decorative gradient bar */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "linear-gradient(90deg, #915EFF, #00DBDE, #915EFF)",
                backgroundSize: "200% 100%",
                animation: "slide 3s linear infinite",
              }}
            />
          </div>
        )}
      </motion.div>

      {/* Sub-caption */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        style={{
          textAlign: "center",
          color: "#aaa6c3",
          fontSize: "15px",
          marginTop: "20px",
        }}
      >
        Watch how I craft cinematic stories through video editing
      </motion.p>

      <style>{`
        @keyframes ping {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 0.4; }
        }
        @keyframes slide {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </section>
  );
};

export default VideoIntro;
