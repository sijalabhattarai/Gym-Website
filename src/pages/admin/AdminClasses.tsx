
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Calendar, Users, Clock, MapPin, Search, Plus, Edit, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminBackButton } from '@/components/admin/AdminBackButton';
import { useFitnessClasses } from '@/hooks/useFitnessClasses';
import { ClassDialog } from '@/components/admin/ClassDialog';

const AdminClasses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const { classes, createClass, updateClass, deleteClass, isLoading } = useFitnessClasses();

  const handleDeleteClass = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await deleteClass(id);
      } catch (error) {
        console.error('Failed to delete class:', error);
      }
    }
  };

  const handleEditClass = (fitnessClass: any) => {
    setSelectedClass(fitnessClass);
    setIsDialogOpen(true);
  };

  const handleCreateClass = () => {
    setSelectedClass(null);
    setIsDialogOpen(true);
  };

  const handleSaveClass = async (classData: any): Promise<boolean> => {
    try {
      let success = false;
      if (selectedClass) {
        success = await updateClass(selectedClass.id, classData);
      } else {
        success = await createClass(classData);
      }
      if (success) {
        setIsDialogOpen(false);
        setSelectedClass(null);
      }
      return success;
    } catch (error) {
      console.error('Failed to save class:', error);
      return false;
    }
  };

  const filteredClasses = classes.filter(fitnessClass =>
    fitnessClass.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fitnessClass.instructor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fitnessClass.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatClassTime = (fitnessClass: any) => {
    if (fitnessClass.scheduled_at) {
      const date = new Date(fitnessClass.scheduled_at);
      return {
        date: date.toLocaleDateString(),
        time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }
    return { date: 'TBD', time: 'TBD' };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <AdminBackButton />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-primary" />
            <h1 className="text-3xl font-bold">Class Management</h1>
          </div>
          <Button onClick={handleCreateClass} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Class
          </Button>
        </div>
        
        <p className="text-muted-foreground">Manage gym classes, schedules, and instructors</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{classes.length}</div>
                  <p className="text-sm text-muted-foreground">Total Classes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {classes.filter(c => c.status === 'active').length}
                  </div>
                  <p className="text-sm text-muted-foreground">Active Classes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {classes.reduce((sum, c) => sum + (c.max_capacity || 0), 0)}
                  </div>
                  <p className="text-sm text-muted-foreground">Total Capacity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search classes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((fitnessClass) => {
            const { date, time } = formatClassTime(fitnessClass);
            return (
              <Card key={fitnessClass.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{fitnessClass.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {fitnessClass.instructor}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(fitnessClass.status || 'scheduled')}>
                      {fitnessClass.status || 'scheduled'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {fitnessClass.description}
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span>{date} at {time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span>{fitnessClass.location || 'Main Gym'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span>{fitnessClass.current_bookings || 0}/{fitnessClass.max_capacity || 20} participants</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditClass(fitnessClass)}
                      className="flex-1"
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteClass(fitnessClass.id)}
                      className="text-red-600 hover:text-red-700"
                      disabled={isLoading}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredClasses.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No classes found matching your search.</p>
            </CardContent>
          </Card>
        )}

        <ClassDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          fitnessClass={selectedClass}
          onSave={handleSaveClass}
          isLoading={isLoading}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminClasses;
