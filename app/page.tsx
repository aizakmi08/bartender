"use client";

import { useState } from 'react';
import { Availability } from '@/components/Availability';
import { BookingForm } from '@/components/BookingForm';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { About } from '@/components/About';
import { MenuPreview } from '@/components/MenuPreview';
import { Process } from '@/components/Process';
import { FAQ } from '@/components/FAQ';
import { Testimonials } from '@/components/Testimonials';
import { TimeSlot } from '@/lib/availability';
import { CheckCircle, Martini, Instagram, Mail, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleDateSelect = (date: string, slots: TimeSlot[]) => {
    setSelectedDate(date);
    // Scroll to booking form is no longer needed as it's adjacent/visible
  };

  const handleBookingSuccess = () => {
    setBookingSuccess(true);
    setSelectedDate(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      <Hero />
      <Features />
      <About />
      <MenuPreview />
      <Process />

      {/* Booking Section */}
      <section id="availability" className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        
        <div className="container px-4 mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-6 mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold">Reserve Your Evening</h2>
            <p className="text-xl text-muted-foreground font-light">Select a date to begin crafting your event.</p>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </motion.div>
          
          {bookingSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-card border border-primary/20 rounded-3xl p-16 text-center space-y-8 relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-primary/5" />
               <div className="relative z-10">
                 <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 text-primary">
                   <CheckCircle className="h-12 w-12" />
                 </div>
                 <h3 className="text-4xl font-display font-bold text-foreground">Request Received</h3>
                 <p className="text-muted-foreground text-lg leading-relaxed">
                   We have received your inquiry. The bartender will review your details and reach out shortly to finalize the menu.
                 </p>
                 <div className="pt-8">
                   <Button onClick={() => setBookingSuccess(false)} variant="outline" className="border-primary/50 hover:bg-primary/10">
                     Book Another Date
                   </Button>
                 </div>
               </div>
            </motion.div>
          ) : (
            <div className="space-y-8">
               <Availability selectedDate={selectedDate} onSelectDate={handleDateSelect} />
               
               <div id="booking-form">
                 <BookingForm 
                   date={selectedDate} 
                   onSuccess={handleBookingSuccess} 
                 />
               </div>
            </div>
          )}
        </div>
      </section>

      <Testimonials />
      <FAQ />

      {/* Footer */}
      <footer className="py-16 bg-muted/10 border-t border-white/5">
         <div className="container px-4 mx-auto">
           <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-primary/10 rounded-full text-primary">
                   <Martini size={20} />
                 </div>
                 <span className="font-display font-bold text-xl tracking-wider">The Private Pour</span>
              </div>
              
              <div className="flex gap-6">
                 <a href="#" className="p-2 hover:text-primary transition-colors"><Instagram size={20} /></a>
                 <a href="#" className="p-2 hover:text-primary transition-colors"><Mail size={20} /></a>
              </div>
           </div>
           
           <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground font-light tracking-widest uppercase">
              <p>© {new Date().getFullYear()} Private Pour. All rights reserved.</p>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 hover:text-primary transition-colors mt-4 md:mt-0">
                 Back to Top <ArrowUp size={14} />
              </button>
           </div>
         </div>
      </footer>
    </main>
  );
}
