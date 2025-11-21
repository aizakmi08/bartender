"use client";

import { motion } from "framer-motion";

const cocktails = [
  {
    name: "The Smoked Maple",
    desc: "Bourbon, smoked maple syrup, angostura bitters, orange peel.",
    tags: ["Classic", "Bold"]
  },
  {
    name: "Velvet Garden",
    desc: "Empress gin, elderflower liqueur, fresh lemon, egg white foam.",
    tags: ["Floral", "Refreshing"]
  },
  {
    name: "Midnight In Oaxaca",
    desc: "Mezcal, blackberry reduction, lime, agave, spiced salt rim.",
    tags: ["Smoky", "Fruity"]
  },
  {
    name: "Golden Hour",
    desc: "Aged rum, pineapple, ginger, turmeric honey, lime wheel.",
    tags: ["Tropical", "Spicy"]
  }
];

export function MenuPreview() {
  return (
    <section className="py-24 bg-muted/10">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Signature Serves</h2>
          <p className="text-muted-foreground">A glimpse into the possibilities for your menu.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {cocktails.map((drink, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center gap-6 p-6 rounded-2xl border border-white/5 bg-card hover:bg-white/5 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-display font-bold text-primary group-hover:scale-110 transition-transform">
                {drink.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-xl font-bold font-display">{drink.name}</h3>
                   <div className="flex gap-2">
                     {drink.tags.map(tag => (
                       <span key={tag} className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-white/10 text-muted-foreground">
                         {tag}
                       </span>
                     ))}
                   </div>
                </div>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {drink.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

