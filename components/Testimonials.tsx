"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The cocktails were the conversation piece of the entire evening. Absolutely flawless execution.",
    author: "Victoria S.",
    event: "Wedding Reception"
  },
  {
    quote: "Professional, charismatic, and the Old Fashioned was simply world-class. Highly recommended.",
    author: "Marcus T.",
    event: "Corporate Gala"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 relative">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Whispers from the Crowd</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-muted/20 p-10 rounded-3xl relative"
            >
              <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-xl italic font-light text-muted-foreground mb-6 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-display font-bold text-lg">{t.author}</p>
                <p className="text-sm text-primary/80 uppercase tracking-widest">{t.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
