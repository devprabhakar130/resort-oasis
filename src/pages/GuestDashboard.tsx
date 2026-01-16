import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useResort, Room } from '@/contexts/ResortContext';
import Navbar from '@/components/layout/Navbar';
import RoomCard from '@/components/cards/RoomCard';
import BookingModal from '@/components/modals/BookingModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Palmtree, 
  Calendar, 
  MapPin, 
  Star,
  Clock,
  CreditCard
} from 'lucide-react';

const GuestDashboard: React.FC = () => {
  const { user } = useAuth();
  const { rooms, bookRoom, getMyBookings } = useResort();
  const myBookings = getMyBookings();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('price-low');
  
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const filteredRooms = rooms
    .filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || room.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

  const handleBookRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 pb-12">
        {/* Hero Section */}
        <div className="relative h-[300px] lg:h-[400px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
            alt="Resort View"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
              <div className="max-w-2xl animate-slide-up">
                <div className="flex items-center gap-2 mb-4">
                  <Palmtree className="w-6 h-6 text-gold" />
                  <span className="text-gold font-medium">Welcome to Paradise</span>
                </div>
                <h1 className="text-3xl lg:text-5xl font-serif font-bold text-white mb-4">
                  Hello, {user?.name?.split(' ')[0]}!
                </h1>
                <p className="text-lg text-white/80">
                  Discover our luxurious rooms and create unforgettable memories at Azure Shores Resort.
                </p>
                <div className="flex items-center gap-6 mt-6">
                  <div className="flex items-center gap-2 text-white/90">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Maldives</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Star className="w-4 h-4 fill-gold text-gold" />
                    <span className="text-sm">5-Star Resort</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 max-w-7xl -mt-12 relative z-10">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-xl p-4 shadow-card border border-border animate-slide-up">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-serif text-foreground">{myBookings.length}</p>
                  <p className="text-xs text-muted-foreground">My Bookings</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-card border border-border animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Palmtree className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-serif text-foreground">{rooms.filter(r => r.available).length}</p>
                  <p className="text-xs text-muted-foreground">Available Rooms</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-card border border-border animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gold/10">
                  <Star className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-serif text-foreground">4.9</p>
                  <p className="text-xs text-muted-foreground">Guest Rating</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-card border border-border animate-slide-up" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <CreditCard className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-serif text-foreground">₹3K+</p>
                  <p className="text-xs text-muted-foreground">Starting Price</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="rooms" className="animate-fade-in">
            <TabsList className="mb-6 bg-card border border-border">
              <TabsTrigger value="rooms">Browse Rooms</TabsTrigger>
              <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            </TabsList>

            <TabsContent value="rooms">
              {/* Filters */}
              <div className="bg-card rounded-2xl border border-border shadow-card p-4 lg:p-6 mb-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search rooms..."
                      className="pl-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-[140px]">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Room Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Standard">Standard</SelectItem>
                        <SelectItem value="Deluxe">Deluxe</SelectItem>
                        <SelectItem value="Suite">Suite</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[160px]">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Room Grid */}
              {filteredRooms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredRooms.map((room, index) => (
                    <div 
                      key={room.id} 
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <RoomCard
                        room={room}
                        onBook={handleBookRoom}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-card rounded-2xl border border-border">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-1">No rooms found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="bookings">
              {myBookings.length > 0 ? (
                <div className="space-y-4">
                  {myBookings.map((booking, index) => {
                    const room = rooms.find(r => r.id === booking.roomId);
                    return (
                      <div 
                        key={booking.id}
                        className="bg-card rounded-2xl border border-border shadow-card overflow-hidden animate-slide-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex flex-col lg:flex-row">
                          <div className="lg:w-48 h-40 lg:h-auto">
                            <img
                              src={room?.image || ''}
                              alt={room?.name || ''}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 p-5">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-serif text-xl font-semibold text-foreground">
                                  {room?.name || 'Unknown Room'}
                                </h3>
                                <p className="text-sm text-muted-foreground">{room?.type} Room</p>
                              </div>
                              <Badge className="bg-primary/10 text-primary border-0">
                                Confirmed
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Check-in</p>
                                <p className="font-medium text-foreground flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {new Date(booking.checkIn).toLocaleDateString()}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Check-out</p>
                                <p className="font-medium text-foreground flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {new Date(booking.checkOut).toLocaleDateString()}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Booked on</p>
                                <p className="font-medium text-foreground flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {new Date(booking.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Total Paid</p>
                                <p className="font-semibold text-primary text-lg">
                                  ₹{booking.totalPrice.toLocaleString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16 bg-card rounded-2xl border border-border">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center mb-4">
                    <Calendar className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-1">No bookings yet</h3>
                  <p className="text-muted-foreground mb-4">Start exploring our rooms and book your perfect stay</p>
                  <Button variant="luxury" onClick={() => document.querySelector('[value="rooms"]')?.dispatchEvent(new Event('click'))}>
                    Browse Rooms
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Booking Modal */}
      <BookingModal
        room={selectedRoom}
        isOpen={isBookingOpen}
        onClose={() => { setIsBookingOpen(false); setSelectedRoom(null); }}
        onConfirm={bookRoom}
      />
    </div>
  );
};

export default GuestDashboard;
