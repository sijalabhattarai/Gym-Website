
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Plus, Mail, Phone, Edit, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { TrainerDialog } from '@/components/admin/TrainerDialog';
import { useTrainers } from '@/hooks/useTrainers';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const AdminTrainers = () => {
  const { trainers, isLoading, createTrainer, updateTrainer, deleteTrainer } = useTrainers();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  const handleCreateTrainer = () => {
    setSelectedTrainer(null);
    setDialogOpen(true);
  };

  const handleEditTrainer = (trainer) => {
    setSelectedTrainer(trainer);
    setDialogOpen(true);
  };

  const handleDeleteTrainer = async (trainerId) => {
    if (window.confirm('Are you sure you want to delete this trainer?')) {
      try {
        await deleteTrainer(trainerId);
      } catch (error) {
        console.error('Failed to delete trainer:', error);
      }
    }
  };

  const handleSaveTrainer = async (data) => {
    try {
      if (selectedTrainer) {
        await updateTrainer(selectedTrainer.id, data);
      } else {
        await createTrainer(data);
      }
    } catch (error) {
      console.error('Failed to save trainer:', error);
      throw error;
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <h1 className="text-3xl font-bold">Trainer Management</h1>
          </div>
          <Button onClick={handleCreateTrainer}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Trainer
          </Button>
        </div>
        <p className="text-muted-foreground">Manage trainers, their profiles, and information</p>

        <div className="grid gap-6">
          {trainers.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No trainers yet. Add your first trainer to get started.</p>
              </CardContent>
            </Card>
          ) : (
            trainers.map((trainer) => (
              <Card key={trainer.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={trainer.image_url || ''} alt={trainer.name} />
                        <AvatarFallback className="text-lg font-semibold bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300">
                          {getInitials(trainer.name)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="space-y-4 flex-1">
                        <div>
                          <h3 className="text-xl font-semibold">{trainer.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {trainer.email}
                            </span>
                            {trainer.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {trainer.phone}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {trainer.bio && (
                          <p className="text-sm text-muted-foreground">{trainer.bio}</p>
                        )}
                        
                        {trainer.specialization && trainer.specialization.length > 0 && (
                          <div>
                            <p className="text-sm font-medium mb-2">Specializations:</p>
                            <div className="flex gap-2 flex-wrap">
                              {trainer.specialization.map((spec, index) => (
                                <Badge key={index} variant="secondary">
                                  {spec}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-4 text-sm">
                          <Badge variant={trainer.is_active ? "default" : "secondary"}>
                            {trainer.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditTrainer(trainer)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteTrainer(trainer.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <TrainerDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          trainer={selectedTrainer}
          onSave={handleSaveTrainer}
          isLoading={false}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminTrainers;
