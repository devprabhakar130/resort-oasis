import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';

// Types
export type RoomType = 'Standard' | 'Deluxe' | 'Suite';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  price: number;
  available: boolean;
  image: string;
  description: string;
  amenities: string[];
}

export interface Booking {
  id: string;
  roomId: string;
  userId: string;
  userName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  createdAt: string;
}

interface ResortContextType {
  rooms: Room[];
  bookings: Booking[];
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  bookRoom: (roomId: string, checkIn: string, checkOut: string) => Promise<{ success: boolean; message: string }>;
  getMyBookings: () => Booking[];
  getStats: () => { totalRooms: number; bookedRooms: number; availableRooms: number; totalBookings: number };
}

// Mock room images (placeholder URLs)
const roomImages = {
  Standard: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  Deluxe: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
  Suite: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
};

// Initial mock rooms
const initialRooms: Room[] = [
  {
    id: '1',
    name: 'Ocean View Standard',
    type: 'Standard',
    price: 3000,
    available: true,
    image: roomImages.Standard,
    description: 'A cozy room with stunning ocean views and modern amenities.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar'],
  },
  {
    id: '2',
    name: 'Garden Deluxe',
    type: 'Deluxe',
    price: 5000,
    available: true,
    image: roomImages.Deluxe,
    description: 'Spacious deluxe room overlooking our beautiful tropical gardens.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Room Service'],
  },
  {
    id: '3',
    name: 'Presidential Suite',
    type: 'Suite',
    price: 9000,
    available: true,
    image: roomImages.Suite,
    description: 'Our finest suite with panoramic views, private jacuzzi, and butler service.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Room Service', 'Jacuzzi', 'Butler'],
  },
  {
    id: '4',
    name: 'Beachfront Standard',
    type: 'Standard',
    price: 3500,
    available: true,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    description: 'Direct beach access with comfortable accommodations.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Beach Access'],
  },
  {
    id: '5',
    name: 'Sunset Deluxe',
    type: 'Deluxe',
    price: 5500,
    available: false,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80',
    description: 'Perfect for watching breathtaking sunsets from your private balcony.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Sunset View', 'Balcony'],
  },
  {
    id: '6',
    name: 'Royal Suite',
    type: 'Suite',
    price: 12000,
    available: true,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    description: 'The ultimate luxury experience with two bedrooms and a private pool.',
    amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Private Pool', 'Butler', 'Spa Access'],
  },
];

const ResortContext = createContext<ResortContextType | undefined>(undefined);

export const ResortProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addRoom = useCallback((room: Omit<Room, 'id'>) => {
    const newRoom: Room = {
      ...room,
      id: String(Date.now()),
    };
    setRooms(prev => [...prev, newRoom]);
  }, []);

  const updateRoom = useCallback((id: string, updates: Partial<Room>) => {
    setRooms(prev => prev.map(room => 
      room.id === id ? { ...room, ...updates } : room
    ));
  }, []);

  const deleteRoom = useCallback((id: string) => {
    setRooms(prev => prev.filter(room => room.id !== id));
  }, []);

  const bookRoom = useCallback(async (roomId: string, checkIn: string, checkOut: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (!user) {
      return { success: false, message: 'Please login to book a room' };
    }

    const room = rooms.find(r => r.id === roomId);
    if (!room) {
      return { success: false, message: 'Room not found' };
    }

    if (!room.available) {
      return { success: false, message: 'Room is not available' };
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    
    const booking: Booking = {
      id: String(Date.now()),
      roomId,
      userId: user.id,
      userName: user.name,
      checkIn,
      checkOut,
      totalPrice: room.price * nights,
      createdAt: new Date().toISOString(),
    };

    setBookings(prev => [...prev, booking]);
    setRooms(prev => prev.map(r => 
      r.id === roomId ? { ...r, available: false } : r
    ));

    return { success: true, message: 'Booking confirmed!' };
  }, [user, rooms]);

  const getMyBookings = useCallback(() => {
    if (!user) return [];
    return bookings.filter(b => b.userId === user.id);
  }, [user, bookings]);

  const getStats = useCallback(() => {
    const totalRooms = rooms.length;
    const bookedRooms = rooms.filter(r => !r.available).length;
    const availableRooms = rooms.filter(r => r.available).length;
    const totalBookings = bookings.length;
    return { totalRooms, bookedRooms, availableRooms, totalBookings };
  }, [rooms, bookings]);

  return (
    <ResortContext.Provider value={{
      rooms,
      bookings,
      addRoom,
      updateRoom,
      deleteRoom,
      bookRoom,
      getMyBookings,
      getStats,
    }}>
      {children}
    </ResortContext.Provider>
  );
};

export const useResort = () => {
  const context = useContext(ResortContext);
  if (!context) {
    throw new Error('useResort must be used within a ResortProvider');
  }
  return context;
};
