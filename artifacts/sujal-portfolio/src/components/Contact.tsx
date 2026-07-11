import { Suspense, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, Preload, useTexture } from "@react-three/drei";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { isWebGLAvailable } from "../utils/webgl";

import SectionWrapper from "../hoc/SectionWrapper";
import { slideIn } from "../utils/motion";

const CanvasLoader = () => {
  return (
    <Html center>
      <div className="flex justify-center items-center flex-col gap-2">
        <div className="canvas-loader" style={{ fontSize: '8px' }}></div>
      </div>
    </Html>
  );
};

const Earth = () => {
  const texture = useTexture("/earth.jpg");
  return (
    <mesh scale={2.5}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial map={texture} metalness={0.1} roughness={0.8} />
    </mesh>
  );
};

const EarthFallback = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-48 h-48 rounded-full border-2 border-[#915EFF]/40 bg-[#151030]/80 flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-[#915EFF]/20 animate-spin" style={{ borderTopColor: "#915EFF" }} />
    </div>
  </div>
);

const EarthCanvas = () => {
  const [webglOk] = useState(() => isWebGLAvailable());

  if (!webglOk) return <EarthFallback />;

  return (
    <CanvasErrorBoundary fallback={<EarthFallback />}>
      <Canvas
        shadows
        frameloop="always"
        dpr={[1, 2]}
        gl={{ preserveDrawingBuffer: true }}
        camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 3, 5]} intensity={1} />
          <OrbitControls
            autoRotate
            autoRotateSpeed={0.6}
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.6}
            minPolarAngle={Math.PI / 2.6}
          />
          <Earth />
          <Preload all />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
};

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_ACCESS_TOKEN;

    if (!serviceId || !templateId || !publicKey) {
      console.warn("EmailJS credentials missing. Form submission bypassed for preview.");
      setTimeout(() => {
        setLoading(false);
        setStatus({ type: "success", message: "Message sent successfully! (Preview mode)" });
        setForm({ name: "", email: "", message: "" });
      }, 1000);
      return;
    }

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          to_name: "Sujal",
          from_email: form.email,
          to_email: "suddugupta4@gmail.com",
          message: form.message,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatus({ type: "success", message: "Message sent successfully!" });
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          const detail = typeof error?.text === "string" ? error.text : "";
          setStatus({
            type: "error",
            message: detail
              ? `Message failed to send: ${detail}`
              : "Ah, something went wrong. Please try again.",
          });
          console.log(error);
        }
      );
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black/50 p-8 rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.05)]"
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          Get in touch
        </p>
        <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          Contact.
        </h3>

        <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col gap-8">
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-primary/50 transition-all"
              required
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-primary/50 transition-all"
              required
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium resize-none focus:ring-2 focus:ring-primary/50 transition-all"
              required
            />
          </label>

          <button
            type="submit"
            className="bg-primary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary/20 hover:bg-primary/80 transition-colors"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          
          {status && (
            <p className={`mt-4 font-medium ${status.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {status.message}
            </p>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px] flex flex-col items-center justify-center"
      >
        <EarthCanvas />
        <div className="flex gap-6 mt-8">
          <a href="https://www.instagram.com/sujal_editxss?igsh=aTkyMmxmMDc5bG5p" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-tertiary border border-white/10 flex items-center justify-center text-white hover:text-[#E1306C] hover:border-[#E1306C] transition-all">
            <FaInstagram size={24} />
          </a>
          <a href="https://youtube.com/@sujal_editxs?si=xANJJaxhu7fKFuU1" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-tertiary border border-white/10 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all">
            <FaYoutube size={24} />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");