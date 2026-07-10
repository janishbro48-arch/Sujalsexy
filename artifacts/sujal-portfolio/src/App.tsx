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
    <div className="relative z-0 bg-background dark">
      <div className="bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      
      <About />
      <Experience />
      <Tech />
      <Works />
      <Feedbacks />
      
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>

      <footer className="w-full bg-background border-t border-[rgba(255,255,255,0.05)] py-6 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center">
          <p className="text-secondary text-sm">
            © {new Date().getFullYear()} Sujal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;