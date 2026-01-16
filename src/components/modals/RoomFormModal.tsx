import React, { useState, useEffect } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Room, RoomType } from '@/contexts/ResortContext';
import { Loader2, Plus, Hotel } from 'lucide-react';

interface RoomFormModalProps {
  room?: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (room: Omit<Room, 'id'> | Room) => void;
}

const roomImages: Record<RoomType, string> = {
  Standard: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  Deluxe: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
  Suite: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
};

const defaultAmenities: Record<RoomType, string[]> = {
  Standard: ['Wi-Fi', 'AC', 'TV', 'Mini Bar'],
  Deluxe: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Room Service'],
  Suite: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Room Service', 'Jacuzzi', 'Butler'],
};

const RoomFormModal: React.FC<RoomFormModalProps> = ({ room, isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Standard' as RoomType,
    price: 3000,
    available: true,
    image: roomImages.Standard,
    description: '',
    amenities: defaultAmenities.Standard,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (room) {
      setFormData({
        name: room.name,
        type: room.type,
        price: room.price,
        available: room.available,
        image: room.image,
        description: room.description,
        amenities: room.amenities,
      });
    } else {
      setFormData({
        name: '',
        type: 'Standard',
        price: 3000,
        available: true,
        image: roomImages.Standard,
        description: '',
        amenities: defaultAmenities.Standard,
      });
    }
  }, [room, isOpen]);

  const handleTypeChange = (type: RoomType) => {
    setFormData(prev => ({
      ...prev,
      type,
      image: roomImages[type],
      amenities: defaultAmenities[type],
      price: type === 'Standard' ? 3000 : type === 'Deluxe' ? 5000 : 9000,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (room) {
      onSubmit({ ...formData, id: room.id });
    } else {
      onSubmit(formData);
    }
    
    setIsLoading(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <Hotel className="w-5 h-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="font-serif text-xl">
                {room ? 'Edit Room' : 'Add New Room'}
              </DialogTitle>
              <DialogDescription>
                {room ? 'Update the room details below' : 'Fill in the details to add a new room'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="name">Room Name</Label>
              <Input
                id="name"
                placeholder="e.g., Ocean View Standard"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Room Type</Label>
              <Select value={formData.type} onValueChange={(v) => handleTypeChange(v as RoomType)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Deluxe">Deluxe</SelectItem>
                  <SelectItem value="Suite">Suite</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price per Night (₹)</Label>
              <Input
                id="price"
                type="number"
                min={1000}
                step={500}
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                required
              />
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the room..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                type="url"
                placeholder="https://..."
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
              />
            </div>

            <div className="col-span-2 flex items-center justify-between p-4 rounded-xl bg-secondary">
              <div>
                <Label htmlFor="available" className="text-base">Available for Booking</Label>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Room will {formData.available ? '' : 'not '}appear as available
                </p>
              </div>
              <Switch
                id="available"
                checked={formData.available}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, available: checked }))}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="luxury" className="flex-1" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {room ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  {room ? 'Update Room' : 'Add Room'}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RoomFormModal;
