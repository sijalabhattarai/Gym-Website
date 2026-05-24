import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ClipboardList, Calendar, User, Clock, MapPin } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Booking {
  id: number;
  memberName: string;
  className: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  bookingDate: string;
  location?: string;
  memberEmail?: string;
}

const AdminBookings = () => {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const { toast } = useToast();
  
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 1,
      memberName: "John Doe",
      memberEmail: "john@example.com",
      className: "Morning Yoga",
      date: "2024-01-15",
      time: "08:00",
      status: "confirmed",
      bookingDate: "2024-01-10",
      location: "Studio A"
    },
    {
      id: 2,
      memberName: "Jane Smith",
      memberEmail: "jane@example.com",
      className: "HIIT Training",
      date: "2024-01-15",
      time: "10:00",
      status: "pending",
      bookingDate: "2024-01-12",
      location: "Main Gym"
    },
    {
      id: 3,
      memberName: "Mike Johnson",
      memberEmail: "mike@example.com",
      className: "Evening Pilates",
      date: "2024-01-15",
      time: "18:00",
      status: "confirmed",
      bookingDate: "2024-01-11",
      location: "Studio B"
    },
    {
      id: 4,
      memberName: "Sarah Wilson",
      memberEmail: "sarah@example.com",
      className: "Strength Training",
      date: "2024-01-16",
      time: "09:00",
      status: "cancelled",
      bookingDate: "2024-01-09",
      location: "Weight Room"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsViewDialogOpen(true);
  };

  const handleConfirmBooking = (bookingId: number) => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, status: 'confirmed' as const } : b
    ));
    toast({
      title: "Booking Confirmed",
      description: "The booking has been successfully confirmed.",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">Booking Management</h1>
        </div>
        <p className="text-muted-foreground">Manage class bookings and member reservations</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600">124</div>
              <p className="text-sm text-muted-foreground">Total Bookings</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">98</div>
              <p className="text-sm text-muted-foreground">Confirmed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-yellow-600">18</div>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-red-600">8</div>
              <p className="text-sm text-muted-foreground">Cancelled</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>Latest class bookings and reservations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {bookings.map((booking) => (
                <div 
                  key={booking.id} 
                  className="flex items-start justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:border-border transition-colors"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{booking.className}</h3>
                      <Badge 
                        variant="outline"
                        className={`${getStatusColor(booking.status)} border`}
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {booking.memberName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {booking.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {booking.time}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Booked on: {booking.bookingDate}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewBooking(booking)}
                      className="bg-background hover:bg-accent"
                    >
                      View
                    </Button>
                    {booking.status === 'pending' && (
                      <Button 
                        size="sm"
                        onClick={() => handleConfirmBooking(booking.id)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Confirm
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* View Booking Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Booking Details</DialogTitle>
            </DialogHeader>
            {selectedBooking && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-3">{selectedBooking.className}</h3>
                  <Badge 
                    variant="outline"
                    className={`${getStatusColor(selectedBooking.status)} border`}
                  >
                    {selectedBooking.status}
                  </Badge>
                </div>
                
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <User className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Member</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.memberName}</p>
                      {selectedBooking.memberEmail && (
                        <p className="text-xs text-muted-foreground">{selectedBooking.memberEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Date</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Time</p>
                      <p className="text-sm text-muted-foreground">{selectedBooking.time}</p>
                    </div>
                  </div>

                  {selectedBooking.location && (
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{selectedBooking.location}</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      Booking created: {selectedBooking.bookingDate}
                    </p>
                  </div>
                </div>

                {selectedBooking.status === 'pending' && (
                  <div className="flex gap-2 pt-4">
                    <Button 
                      className="flex-1"
                      onClick={() => {
                        handleConfirmBooking(selectedBooking.id);
                        setIsViewDialogOpen(false);
                      }}
                    >
                      Confirm Booking
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setIsViewDialogOpen(false)}
                    >
                      Close
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminBookings;
