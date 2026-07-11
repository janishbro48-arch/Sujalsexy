import SectionWrapper from "../hoc/SectionWrapper";
import { technologies } from "../constants";

const Tech = () => (
  <div>
    <div className="text-center mb-10">
      <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
        What technologies I use
      </p>
      <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
        Skills & Tools.
      </h2>
    </div>

    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((tech) => (
        <div
          className="w-28 flex flex-col items-center gap-3 group"
          key={tech.name}
        >
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center p-4 border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(145,94,255,0.4)]"
            style={{ background: tech.bg }}
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
          <p className="text-secondary text-sm font-medium text-center">{tech.name}</p>
        </div>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Tech, "skills");
