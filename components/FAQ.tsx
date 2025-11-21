"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do you provide the alcohol?",
    a: "Typically, due to licensing laws, the client purchases the alcohol. However, we provide a detailed shopping list tailored to your menu and guest count to make procurement easy. We handle all mixers, garnishes, ice, and tools."
  },
  {
    q: "How much setup time do you need?",
    a: "We require access to the bar area at least 60 minutes prior to service start time to chill glassware, prep garnishes, and organize the station for efficiency."
  },
  {
    q: "Do you travel?",
    a: "Yes, we serve the greater metropolitan area. Events further than 30 miles may incur a small travel fee, which will be discussed during the consultation."
  },
  {
    q: "What if my guests don't drink alcohol?",
    a: "We pride ourselves on our 'Zero-Proof' program. We craft complex, delicious mocktails using fresh juices, shrubs, and botanicals so every guest feels included."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-muted/5">
      <div className="container px-4 mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">Common Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-xl bg-card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-medium text-lg pr-8">{faq.q}</span>
                {openIndex === i ? <Minus className="text-primary shrink-0" /> : <Plus className="text-muted-foreground shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed border-t border-white/5 mt-2">
                      <div className="pt-4">{faq.a}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

