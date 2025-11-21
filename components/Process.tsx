"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Reserve",
    desc: "Select your date and time. We'll confirm availability instantly."
  },
  {
    num: "02",
    title: "Consult",
    desc: "We discuss your vision, guest count, and preferences to design the perfect menu."
  },
  {
    num: "03",
    title: "Curate",
    desc: "We provide a shopping list or handle full procurement of spirits and mixers."
  },
  {
    num: "04",
    title: "Enjoy",
    desc: "On event day, we arrive early to set up. You relax and enjoy the party."
  }
];

export function Process() {
  return (
    <section className="py-24 relative">
      <div className="container px-4 mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative pt-8 text-center md:text-left"
              >
                 <div className="w-8 h-8 rounded-full bg-background border border-primary flex items-center justify-center text-xs font-bold text-primary mb-6 mx-auto md:mx-0 relative z-10">
                   <div className="w-2 h-2 rounded-full bg-primary" />
                 </div>
                 <h3 className="text-6xl font-display font-bold text-white/5 absolute top-0 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 -z-10">
                   {step.num}
                 </h3>
                 <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                 <p className="text-muted-foreground text-sm leading-relaxed">
                   {step.desc}
                 </p>
              </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
}

