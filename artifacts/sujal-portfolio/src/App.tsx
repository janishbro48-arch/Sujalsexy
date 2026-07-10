import {
  Navbar,
  Hero,
  VideoIntro,
  About,
  Experience,
  Tech,
  Works,
  Feedbacks,
  Contact,
  StarsCanvas,
} from "./components";

function App() {
  return (
    <div style={{ background: "#050816", minHeight: "100vh", position: "relative" }}>
      {/* Stars fixed behind all content */}
      <StarsCanvas />

      {/* All page content sits above stars */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Hero />
        <VideoIntro />
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />
        <Contact />

        <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px 0", marginTop: "40px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
            <p style={{ color: "#aaa6c3", fontSize: "14px" }}>
              © {new Date().getFullYear()} Sujal. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
