import React from 'react';
import { Room } from '@/contexts/ResortContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wifi, Tv, Wind, Coffee, Waves, User, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoomCardProps {
  room: Room;
  onBook?: (room: Room) => void;
  onEdit?: (room: Room) => void;
  onDelete?: (room: Room) => void;
  isAdmin?: boolean;
}

const amenityIcons: Record<string, React.ReactNode> = {
  'Wi-Fi': <Wifi className="w-3.5 h-3.5" />,
  'TV': <Tv className="w-3.5 h-3.5" />,
  'AC': <Wind className="w-3.5 h-3.5" />,
  'Mini Bar': <Coffee className="w-3.5 h-3.5" />,
  'Jacuzzi': <Waves className="w-3.5 h-3.5" />,
  'Butler': <User className="w-3.5 h-3.5" />,
};

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook, onEdit, onDelete, isAdmin }) => {
  const typeColors = {
    Standard: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Deluxe: 'bg-blue-100 text-blue-700 border-blue-200',
    Suite: 'bg-amber-100 text-amber-700 border-amber-200',
  };

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 border border-border">
      {/* Image Container */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={cn("border", typeColors[room.type])}>
            {room.type}
          </Badge>
        </div>
        
        <div className="absolute top-4 right-4">
          <Badge 
            variant={room.available ? "default" : "secondary"}
            className={cn(
              room.available 
                ? "bg-emerald-500 hover:bg-emerald-600" 
                : "bg-muted text-muted-foreground"
            )}
          >
            {room.available ? 'Available' : 'Booked'}
          </Badge>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-4 right-4">
          <div className="bg-card/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
            <span className="text-lg font-bold text-primary">₹{room.price.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">/night</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {room.name}
          </h3>
          <div className="flex items-center gap-0.5 text-gold shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">4.9</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {room.description}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-5">
          {room.amenities.slice(0, 4).map((amenity) => (
            <span
              key={amenity}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
            >
              {amenityIcons[amenity] || null}
              {amenity}
            </span>
          ))}
          {room.amenities.length > 4 && (
            <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground">
              +{room.amenities.length - 4} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {isAdmin ? (
            <>
              <Button 
                variant="outline-luxury" 
                size="sm" 
                className="flex-1"
                onClick={() => onEdit?.(room)}
              >
                Edit
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => onDelete?.(room)}
              >
                Delete
              </Button>
            </>
          ) : (
            <Button
              variant={room.available ? "luxury" : "secondary"}
              className="w-full"
              disabled={!room.available}
              onClick={() => onBook?.(room)}
            >
              {room.available ? 'Book Now' : 'Not Available'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
