"use client";

import { motion } from "framer-motion";
import { GlassWater, Clock, Gem } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "On Your Time",
    description: "Late nights, early brunches, or holiday soirees. The bar opens when you say so."
  },
  {
    icon: GlassWater,
    title: "Curated Menus",
    description: "From prohibition classics to modern infusions, we design a cocktail list that tells your story."
  },
  {
    icon: Gem,
    title: "White Glove Service",
    description: "Impeccable hospitality. We handle the setup, service, and breakdown with discreet professionalism."
  }
];

export function Features() {
  return (
    <section className="py-32 bg-muted/30 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative p-8 rounded-2xl border border-white/5 bg-card hover:bg-white/5 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

