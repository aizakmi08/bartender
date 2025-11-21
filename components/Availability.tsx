"use client";

import { useState, useEffect, useRef } from 'react';
import { format, parseISO } from 'date-fns';
import { TimeSlot } from '@/lib/availability';
import { motion } from 'framer-motion';
import { CalendarDays, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from './ui/Button';

interface AvailabilityProps {
  selectedDate: string | null;
  onSelectDate: (date: string, slots: TimeSlot[]) => void;
}

export function Availability({ selectedDate, onSelectDate }: AvailabilityProps) {
  const [slots, setSlots] = useState<Record<string, TimeSlot[]>>({});
  const [loading, setLoading] = useState(true);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/availability?days=30')
      .then(res => res.json())
      .then(data => {
        setSlots(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleCustomDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const date = e.target.value;
      if (date) {
          onSelectDate(date, []); 
      }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) return (
    <div className="flex justify-center py-12">
      <div className="animate-pulse text-primary font-display text-xl">Loading calendar...</div>
    </div>
  );

  const sortedDates = Object.keys(slots).sort();

  return (
    <div className="w-full max-w-6xl mx-auto relative group">
      {/* Scroll Controls */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
        <Button size="icon" variant="outline" className="rounded-full bg-background/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground" onClick={() => scroll('left')}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
        <Button size="icon" variant="outline" className="rounded-full bg-background/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground" onClick={() => scroll('right')}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-6 px-4 snap-x snap-mandatory scrollbar-hide mask-fade-sides"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {sortedDates.map((date, i) => {
            const isSelected = selectedDate === date;
            return (
              <motion.div
                key={date}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="snap-center shrink-0"
              >
                <button
                    className={`
                      relative w-24 h-32 flex flex-col items-center justify-center gap-1 rounded-2xl border transition-all duration-300 group/btn overflow-hidden
                      ${isSelected 
                        ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_30px_-5px_hsl(45,93%,47%,0.5)] scale-105' 
                        : 'border-white/10 bg-card/50 hover:border-primary/50 hover:bg-white/5'
                      }
                    `}
                    onClick={() => onSelectDate(date, slots[date])}
                >
                    {/* Glass Shine Effect on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                    
                    <span className={`text-[10px] font-medium uppercase tracking-widest ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                        {format(parseISO(date), 'EEE')}
                    </span>
                    <span className={`text-3xl font-display font-bold ${isSelected ? 'text-primary-foreground' : 'text-foreground'}`}>
                        {format(parseISO(date), 'd')}
                    </span>
                    <span className={`text-[10px] uppercase tracking-widest ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                        {format(parseISO(date), 'MMM')}
                    </span>
                    
                    {/* Active Dot */}
                    {isSelected && (
                      <motion.div 
                        layoutId="activeDot"
                        className="absolute bottom-2 w-1 h-1 rounded-full bg-current" 
                      />
                    )}
                </button>
              </motion.div>
            );
        })}

        {/* Custom Date Picker Trigger */}
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: sortedDates.length * 0.05 }}
            className="snap-center shrink-0"
        >
            <div className="relative w-24 h-32">
                <button
                    className="w-full h-full flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 border-dashed hover:border-primary/50 hover:bg-white/5 transition-all duration-300 group/picker"
                    onClick={() => dateInputRef.current?.showPicker()}
                >
                    <div className="p-2 rounded-full bg-white/5 group-hover/picker:bg-primary/20 transition-colors">
                      <CalendarDays className="w-5 h-5 text-muted-foreground group-hover/picker:text-primary" />
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                        More
                    </span>
                </button>
                <input 
                    type="date"
                    ref={dateInputRef}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleCustomDateChange}
                />
            </div>
        </motion.div>
      </div>
    </div>
  );
}
