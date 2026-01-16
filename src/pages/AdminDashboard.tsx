import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useResort, Room } from '@/contexts/ResortContext';
import Navbar from '@/components/layout/Navbar';
import StatsCard from '@/components/cards/StatsCard';
import RoomCard from '@/components/cards/RoomCard';
import RoomFormModal from '@/components/modals/RoomFormModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Hotel, Users, Calendar, TrendingUp, Plus, Search, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { rooms, bookings, getStats, addRoom, updateRoom, deleteRoom } = useResort();
  const { toast } = useToast();
  const stats = getStats();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterAvailability, setFilterAvailability] = useState<string>('all');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [deletingRoom, setDeletingRoom] = useState<Room | null>(null);

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || room.type === filterType;
    const matchesAvailability = filterAvailability === 'all' || 
      (filterAvailability === 'available' ? room.available : !room.available);
    return matchesSearch && matchesType && matchesAvailability;
  });

  const handleAddRoom = (roomData: Omit<Room, 'id'>) => {
    addRoom(roomData);
    toast({
      title: "Room Added! 🎉",
      description: `${roomData.name} has been added to the resort.`,
    });
  };

  const handleEditRoom = (room: Room) => {
    setEditingRoom(room);
    setIsFormOpen(true);
  };

  const handleUpdateRoom = (roomData: Room) => {
    updateRoom(roomData.id, roomData);
    setEditingRoom(null);
    toast({
      title: "Room Updated",
      description: `${roomData.name} has been updated.`,
    });
  };

  const handleDeleteRoom = () => {
    if (deletingRoom) {
      deleteRoom(deletingRoom.id);
      toast({
        title: "Room Deleted",
        description: `${deletingRoom.name} has been removed.`,
      });
      setDeletingRoom(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-primary/10">
                <Hotel className="w-6 h-6 text-primary" />
              </div>
              <span className="px-3 py-1 text-xs font-semibold uppercase rounded-full bg-gold/10 text-gold">
                Admin Dashboard
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">
              Welcome back, {user?.name}
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your resort operations from here
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
            <StatsCard
              title="Total Rooms"
              value={stats.totalRooms}
              icon={Hotel}
              variant="primary"
              description="All resort rooms"
            />
            <StatsCard
              title="Available Rooms"
              value={stats.availableRooms}
              icon={Calendar}
              description="Ready for booking"
            />
            <StatsCard
              title="Booked Rooms"
              value={stats.bookedRooms}
              icon={TrendingUp}
              variant="gold"
              description="Currently occupied"
            />
            <StatsCard
              title="Total Bookings"
              value={stats.totalBookings}
              icon={Users}
              description="All time bookings"
            />
          </div>

          {/* Room Management Section */}
          <div className="bg-card rounded-2xl border border-border shadow-card p-6 animate-slide-up">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-serif font-semibold text-foreground">Room Management</h2>
                <p className="text-muted-foreground text-sm mt-1">Add, edit or remove resort rooms</p>
              </div>
              <Button variant="luxury" onClick={() => { setEditingRoom(null); setIsFormOpen(true); }}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Room
              </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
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
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Standard">Standard</SelectItem>
                    <SelectItem value="Deluxe">Deluxe</SelectItem>
                    <SelectItem value="Suite">Suite</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterAvailability} onValueChange={setFilterAvailability}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                  </SelectContent>
                </Select>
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
                      isAdmin
                      onEdit={handleEditRoom}
                      onDelete={setDeletingRoom}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center mb-4">
                  <Hotel className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-1">No rooms found</h3>
                <p className="text-muted-foreground">
                  {searchQuery || filterType !== 'all' || filterAvailability !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Add your first room to get started'}
                </p>
              </div>
            )}
          </div>

          {/* Recent Bookings */}
          {bookings.length > 0 && (
            <div className="mt-8 bg-card rounded-2xl border border-border shadow-card p-6 animate-slide-up">
              <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Recent Bookings</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Guest</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Room</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Check-in</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Check-out</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map((booking) => {
                      const room = rooms.find(r => r.id === booking.roomId);
                      return (
                        <tr key={booking.id} className="border-b border-border last:border-0">
                          <td className="py-4 px-4 text-sm text-foreground">{booking.userName}</td>
                          <td className="py-4 px-4 text-sm text-foreground">{room?.name || 'Unknown'}</td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {new Date(booking.checkIn).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {new Date(booking.checkOut).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4 text-sm text-right font-medium text-primary">
                            ₹{booking.totalPrice.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <RoomFormModal
        room={editingRoom}
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingRoom(null); }}
        onSubmit={(data) => {
          if ('id' in data) {
            handleUpdateRoom(data);
          } else {
            handleAddRoom(data);
          }
        }}
      />

      <AlertDialog open={!!deletingRoom} onOpenChange={() => setDeletingRoom(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Room?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingRoom?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteRoom}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
