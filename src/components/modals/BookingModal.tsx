import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Room } from '@/contexts/ResortContext';
import { Calendar, CreditCard, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BookingModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (roomId: string, checkIn: string, checkOut: string) => Promise<{ success: boolean; message: string }>;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, isOpen, onClose, onConfirm }) => {
  const { toast } = useToast();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const calculateTotal = () => {
    if (!checkIn || !checkOut || !room) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * room.price : 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!room || !checkIn || !checkOut) return;

    setIsLoading(true);
    const result = await onConfirm(room.id, checkIn, checkOut);
    setIsLoading(false);

    if (result.success) {
      toast({
        title: "Booking Confirmed! 🎉",
        description: `Your reservation for ${room.name} has been confirmed.`,
      });
      onClose();
      setCheckIn('');
      setCheckOut('');
    } else {
      toast({
        title: "Booking Failed",
        description: result.message,
        variant: "destructive",
      });
    }
  };

  if (!room) return null;

  const nights = calculateTotal() / room.price || 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        {/* Header with Image */}
        <div className="relative h-40 overflow-hidden">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <DialogTitle className="text-2xl font-serif text-white">{room.name}</DialogTitle>
            <DialogDescription className="text-white/80 mt-1">
              {room.type} Room • ₹{room.price.toLocaleString()}/night
            </DialogDescription>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkIn" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Check-in Date
              </Label>
              <Input
                id="checkIn"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkOut" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Check-out Date
              </Label>
              <Input
                id="checkOut"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Price Summary */}
          {checkIn && checkOut && calculateTotal() > 0 && (
            <div className="bg-secondary rounded-xl p-4 space-y-3 animate-fade-in">
              <h4 className="font-medium text-foreground">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>₹{room.price.toLocaleString()} × {nights} night{nights > 1 ? 's' : ''}</span>
                  <span>₹{(room.price * nights).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Service Fee</span>
                  <span>₹0</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-semibold text-foreground">
                  <span>Total</span>
                  <span className="text-primary">₹{calculateTotal().toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="gold" 
              className="flex-1"
              disabled={isLoading || !checkIn || !checkOut || calculateTotal() <= 0}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  Confirm Booking
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            This is a demo. No actual payment will be processed.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
