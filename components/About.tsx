"use client";

import { motion } from "framer-motion";
import { GlassWater } from "lucide-react";

export function About() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
               {/* Using a high-quality unsplash placeholder that fits the vibe */}
               <img 
                 src="/bartender.jpg" 
                 alt="Bartender mixing drink" 
                 className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
               />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-muted/20 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center p-8 text-center z-20">
               <p className="font-display text-lg font-bold text-primary">10+ Years<br/><span className="text-sm font-sans text-muted-foreground font-normal">Experience</span></p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold">The Art of the <span className="text-primary">Pour</span></h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-light">
              <p>
                Bartending is more than just mixing liquids; it’s about curating an atmosphere. My journey began in high-end speakeasies, where I learned that a great cocktail tells a story.
              </p>
              <p>
                I specialize in bringing that sophisticated, members-only club vibe to your private residence or venue. Whether it&apos;s a smoked Old Fashioned or a delicate gin botanical infusion, every glass is crafted with precision, passion, and a touch of theater.
              </p>
              <p>
                When you hire me, you aren&apos;t just getting a bartender—you&apos;re getting a host who anticipates needs before they arise.
              </p>
            </div>
            
            <div className="pt-4">
               <div className="flex items-center gap-4">
                 <div className="h-px flex-1 bg-white/10" />
                 <GlassWater className="text-primary" />
                 <div className="h-px flex-1 bg-white/10" />
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
