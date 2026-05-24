
import { AdminLayout } from '@/components/admin/AdminLayout';
import ContactMessages from '@/components/admin/ContactMessages';

const AdminMessages = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Messages</h1>
          <p className="text-muted-foreground">
            Manage and respond to contact form submissions from your website visitors.
          </p>
        </div>
        
        <ContactMessages />
      </div>
    </AdminLayout>
  );
};

export default AdminMessages;
