import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";

const apps = [
  {
    name: "CapCut",
    bg: "#000000",
    border: "#ffffff",
    label: "C",
    labelColor: "#ffffff",
    glow: "rgba(255,255,255,0.3)",
    desc: "Primary Editor",
  },
  {
    name: "Alight Motion",
    bg: "#0a0a0a",
    border: "#00FF88",
    label: "AM",
    labelColor: "#00FF88",
    glow: "rgba(0,255,136,0.4)",
    desc: "Motion Graphics",
  },
  {
    name: "Premiere Pro",
    bg: "#00005b",
    border: "#9999FF",
    label: "Pr",
    labelColor: "#9999FF",
    glow: "rgba(153,153,255,0.4)",
    desc: "Pro Editing",
  },
  {
    name: "After Effects",
    bg: "#1a0050",
    border: "#915EFF",
    label: "Ae",
    labelColor: "#915EFF",
    glow: "rgba(145,94,255,0.4)",
    desc: "VFX & Compositing",
  },
];

const AppLogo = ({ app, index }: { app: typeof apps[0]; index: number }) => (
  <motion.div
    variants={fadeIn("up", "spring", 0.15 * index, 0.6)}
    className="flex flex-col items-center gap-3"
  >
    <div
      className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black transition-transform duration-300 hover:scale-110 cursor-default select-none"
      style={{
        background: app.bg,
        border: `2px solid ${app.border}`,
        color: app.labelColor,
        boxShadow: `0 0 18px ${app.glow}, inset 0 0 10px rgba(0,0,0,0.5)`,
        letterSpacing: "-0.5px",
      }}
    >
      {app.label}
    </div>
    <div className="text-center">
      <p className="text-white text-sm font-semibold">{app.name}</p>
      <p className="text-[#aaa6c3] text-xs">{app.desc}</p>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Overview.</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">About Me.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I'm Sujal, a passionate video editor with expertise in crafting cinematic content.
        I specialize in CapCut and Alight Motion to create stunning reels, YouTube videos, and motion-heavy edits.
        My editing style blends smooth transitions, dynamic text animations, and precise color grading —
        turning raw footage into visual stories that leave a lasting impression.
      </motion.p>

      {/* App Logos */}
      <div className="mt-14 flex flex-wrap justify-start gap-10">
        {apps.map((app, index) => (
          <AppLogo key={app.name} app={app} index={index} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
