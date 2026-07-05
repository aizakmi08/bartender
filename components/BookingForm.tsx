"use client";

import { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent } from './ui/Card';
import { motion } from 'framer-motion';

interface BookingFormProps {
  date: string | null;
  onSuccess: () => void;
}

export function BookingForm({ date: initialDate, onSuccess }: BookingFormProps) {
  const [date, setDate] = useState(initialDate);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '',
    startTime: '',
    endTime: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync internal state if prop changes (e.g. user clicks a new date in the list)
  useEffect(() => {
    if (initialDate) setDate(initialDate);
  }, [initialDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError("Please select a date.");
      return;
    }
    
    const startMin = parseTime(formData.startTime);
    const endMin = parseTime(formData.endTime);
    
    if (startMin >= endMin) {
        setError("End time must be after start time.");
        return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          date,
          guests: formData.guests
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to book');
      }

      onSuccess();
      setFormData({ name: '', email: '', phone: '', guests: '', startTime: '', endTime: '', notes: '' });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to book');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const parseTime = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto mt-12"
    >
      <Card className="bg-card/50 border-white/10 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-display font-bold mb-2">Request Reservation</h3>
            <p className="text-muted-foreground text-sm mb-4">
              {date ? 'Confirm your event details below' : 'Please select a date above or enter one manually'}
            </p>
            
            {/* Editable Date Input */}
            <div className="max-w-xs mx-auto">
               <Input 
                  type="date" 
                  value={date || ''} 
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-background/50 border-primary/30 focus:border-primary text-center h-12 font-medium"
                  required
               />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="p-4 text-sm text-red-200 bg-red-900/20 border border-red-900/50 rounded-lg"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Name</label>
              <Input 
                id="name" name="name" 
                required 
                className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                value={formData.name} onChange={handleChange} 
                placeholder="Jane Doe" 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email</label>
                  <Input 
                  id="email" name="email" type="email" 
                  required 
                  className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                  value={formData.email} onChange={handleChange} 
                  placeholder="jane@example.com" 
                  />
              </div>
              <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Phone</label>
                  <Input 
                  id="phone" name="phone" type="tel" 
                  required 
                  className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                  value={formData.phone} onChange={handleChange} 
                  placeholder="(555) 123-4567" 
                  />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label htmlFor="startTime" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Start Time</label>
                  <Input 
                      id="startTime" name="startTime" type="time" 
                      required
                      className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                      value={formData.startTime} onChange={handleChange}
                  />
               </div>
               <div className="space-y-2">
                  <label htmlFor="endTime" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">End Time</label>
                  <Input 
                      id="endTime" name="endTime" type="time" 
                      required
                      className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                      value={formData.endTime} onChange={handleChange}
                  />
               </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="guests" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Estimated Guests</label>
              <Input 
                id="guests" name="guests" type="number" min="1" 
                required 
                className="bg-background/50 border-white/10 focus:border-primary/50 h-12"
                value={formData.guests} onChange={handleChange} 
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="notes" className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Special Requests</label>
              <textarea 
                id="notes" name="notes" 
                className="flex min-h-[120px] w-full rounded-md border border-white/10 bg-background/50 px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus:border-primary/50 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                value={formData.notes} onChange={handleChange}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-bold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 mt-4" 
              disabled={loading}
            >
              {loading ? 'Sending Request...' : 'Submit Request'}
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-4">
                We will review your details and confirm shortly.
            </p>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
