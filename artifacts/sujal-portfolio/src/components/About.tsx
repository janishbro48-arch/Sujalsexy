import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";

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
    </>
  );
};

export default SectionWrapper(About, "about");