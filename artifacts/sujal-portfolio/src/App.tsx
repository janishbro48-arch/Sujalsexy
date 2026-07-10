import {
  Navbar,
  Hero,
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
    <div className="relative z-0" style={{ background: "#050816", minHeight: "100vh" }}>
      {/* Stars canvas fixed behind all content */}
      <StarsCanvas />

      <div className="relative z-10">
        <div>
          <Navbar />
          <Hero />
        </div>

        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />
        <Contact />

        <footer className="w-full border-t border-[rgba(255,255,255,0.05)] py-6 mt-10">
          <div className="max-w-7xl mx-auto px-6 flex justify-center items-center">
            <p className="text-[#aaa6c3] text-sm">
              © {new Date().getFullYear()} Sujal. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;