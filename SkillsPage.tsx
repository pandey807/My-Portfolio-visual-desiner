import { motion } from "motion/react";
import { ArrowLeft, Palette, Layout, PenTool, Figma, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const skillDetails = [
  {
    name: "Canva",
    icon: <Palette className="text-cyan-accent" size={48} />,
    description: "My primary tool for rapid prototyping and high-fidelity infographic design.",
    proficiency: "Expert (95%)",
    details: [
      "Advanced use of custom frames and grid systems for structured data layouts.",
      "Expertise in brand kit management to ensure 100% consistency across multi-page reports.",
      "Mastery of Canva's animation engine for creating engaging social media motion graphics.",
      "Strategic use of data-to-design workflows for complex statistical visualizations."
    ],
    experience: "Used in 40+ professional projects ranging from corporate reports to viral social campaigns."
  },
  {
    name: "Figma",
    icon: <Figma className="text-cyan-accent" size={48} />,
    description: "Leveraging Figma for precise UI/UX concepts and collaborative design systems.",
    proficiency: "Advanced (75%)",
    details: [
      "Building scalable component libraries with auto-layout and variants.",
      "Creating interactive prototypes to test user flow and gesture-based navigation.",
      "Utilizing Figma's vector network tools for custom icon and logo design.",
      "Collaborating with developers through precise handoff documentation and CSS export."
    ],
    experience: "Currently my go-to tool for all digital interface and experimental UI projects."
  },
  {
    name: "Visual Design Principles",
    icon: <PenTool className="text-cyan-accent" size={48} />,
    description: "The foundational theory that drives every creative decision I make.",
    proficiency: "Expert (92%)",
    details: [
      "Deep understanding of Gestalt principles to guide user attention and hierarchy.",
      "Advanced color theory application for emotional resonance and accessibility (WCAG).",
      "Strategic use of white space to reduce cognitive load in data-heavy infographics.",
      "Mastery of visual balance and rhythm to create professional, polished layouts."
    ],
    experience: "The core foundation applied to every project in my portfolio."
  },
  {
    name: "Layout & Typography",
    icon: <Layout className="text-cyan-accent" size={48} />,
    description: "The art of structuring information for maximum clarity and impact.",
    proficiency: "Expert (90%)",
    details: [
      "Expertise in grid-based design for complex, multi-layered information architecture.",
      "Strategic font pairing to establish tone, authority, and readability.",
      "Advanced typesetting for both digital screens and high-resolution print media.",
      "Focus on 'scannability'—ensuring key data points are immediately visible."
    ],
    experience: "Specialized focus during my year of professional marketing and design work."
  }
];

export default function SkillsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-navy min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-cyan-accent font-mono text-sm mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Technical <span className="text-cyan-accent">Expertise</span>
            </h1>
            <p className="text-xl text-off-white/60 max-w-3xl leading-relaxed">
              A deep dive into the tools and methodologies I use to transform raw data into 
              compelling visual narratives. My expertise is built on a foundation of 
              technical mastery and artistic intuition.
            </p>
          </motion.div>

          <div className="space-y-12">
            {skillDetails.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-navy-light rounded-3xl p-8 md:p-12 border border-white/5 hover:border-cyan-accent/20 transition-all"
              >
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/3">
                    <div className="mb-8">{skill.icon}</div>
                    <h2 className="text-3xl font-bold mb-4">{skill.name}</h2>
                    <p className="text-cyan-accent font-mono text-sm mb-6 uppercase tracking-widest">
                      Proficiency: {skill.proficiency}
                    </p>
                    <p className="text-off-white/70 leading-relaxed mb-8">
                      {skill.description}
                    </p>
                    <div className="p-6 bg-navy rounded-2xl border border-white/5">
                      <p className="text-xs text-off-white/40 uppercase tracking-widest mb-2">Experience</p>
                      <p className="text-sm text-off-white/80 italic">"{skill.experience}"</p>
                    </div>
                  </div>
                  
                  <div className="lg:w-2/3">
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                      <span className="w-8 h-1 bg-cyan-accent rounded-full" />
                      Core Knowledge & Application
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      {skill.details.map((detail, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-navy/50 rounded-xl border border-white/5">
                          <CheckCircle2 className="text-cyan-accent shrink-0" size={20} />
                          <p className="text-off-white/60 text-sm leading-relaxed">
                            {detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
