import { motion } from "motion/react";
import { Palette, Layout, PenTool, Figma, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const skills = [
  {
    name: "Canva",
    level: "Expert",
    icon: <Palette className="text-cyan-accent" size={32} />,
    description: "Advanced layout design, custom templates, and brand consistency.",
    progress: 95,
  },
  {
    name: "Figma",
    level: "Learning",
    icon: <Figma className="text-cyan-accent" size={32} />,
    description: "UI/UX prototyping, component systems, and collaborative design.",
    progress: 60,
  },
  {
    name: "Visual Design",
    level: "Advanced",
    icon: <PenTool className="text-cyan-accent" size={32} />,
    description: "Color theory, typography, and high-impact visual hierarchy.",
    progress: 90,
  },
  {
    name: "Layout & Typography",
    level: "Expert",
    icon: <Layout className="text-cyan-accent" size={32} />,
    description: "Structuring complex information for maximum readability.",
    progress: 92,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-navy-dark border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-cyan-accent font-mono mb-2 uppercase tracking-widest text-sm"
          >
            Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Skills & <span className="text-cyan-accent">Tools</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-off-white/60 text-lg leading-relaxed"
          >
            My toolkit is a blend of industry-standard software and foundational design principles. 
            I focus on tools that allow for precision, scalability, and high-impact visual storytelling.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-navy-light rounded-2xl border border-white/5 hover:border-cyan-accent/20 transition-all group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
              <p className="text-cyan-accent font-mono text-xs mb-4 uppercase tracking-widest">
                {skill.level}
              </p>
              <p className="text-off-white/60 text-sm mb-6 leading-relaxed">
                {skill.description}
              </p>
              
              <div className="w-full bg-navy h-1.5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full bg-cyan-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy-light border border-cyan-accent/30 text-cyan-accent rounded-full hover:bg-cyan-accent hover:text-navy transition-all group font-bold"
          >
            View Detailed Skillset
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
