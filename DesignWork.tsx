import { motion } from "motion/react";

const designs = [
  {
    id: 1,
    title: "Social Media Campaign",
    type: "Marketing",
    image: "https://picsum.photos/seed/design1/800/600",
  },
  {
    id: 2,
    title: "Brand Identity",
    type: "Branding",
    image: "https://picsum.photos/seed/design2/800/600",
  },
  {
    id: 3,
    title: "Minimalist Posters",
    type: "Art Direction",
    image: "https://picsum.photos/seed/design3/800/600",
  },
  {
    id: 4,
    title: "UI/UX Concepts",
    type: "Digital Design",
    image: "https://picsum.photos/seed/design4/800/600",
  },
];

export default function DesignWork() {
  return (
    <section id="designs" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-accent font-mono mb-2 uppercase tracking-widest text-sm"
          >
            Versatility
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Design <span className="text-cyan-accent">Work</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {designs.map((design, i) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={design.image}
                alt={design.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <p className="text-cyan-accent font-mono text-xs mb-1 uppercase tracking-widest">
                  {design.type}
                </p>
                <h3 className="text-2xl font-bold text-off-white">{design.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
