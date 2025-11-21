"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Martini, Sparkles } from "lucide-react";
import { Button } from "./ui/Button";

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px]" />
      </div>
      
      <motion.div 
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative z-10 px-4 text-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="p-4 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm">
            <Martini className="w-8 h-8 text-primary" />
          </div>
        </motion.div>

        <motion.h1 
          style={{ y: y1, opacity }}
          className="text-6xl md:text-8xl font-display font-bold text-foreground leading-tight tracking-tighter"
        >
          The Private <br/>
          <span className="text-primary italic pr-2">Pour</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light tracking-wide"
        >
          Elevating gatherings into <span className="text-foreground font-medium">experiences</span>. 
          Bespoke mixology for those who appreciate the craft.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="pt-8"
        >
          <Button 
            size="lg" 
            className="rounded-full px-10 py-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-[0_0_20px_-5px_hsl(45,93%,47%)] hover:shadow-[0_0_30px_-5px_hsl(45,93%,47%)]"
            onClick={() => document.getElementById('availability')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reserve Your Date
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}

