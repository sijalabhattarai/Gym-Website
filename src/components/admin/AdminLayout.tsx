
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { AdminSidebar } from './AdminSidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-gradient-to-br from-background via-background to-muted">
        <AdminSidebar />
        
        <SidebarInset className="flex-1">
          <Header />
          
          {/* Mobile Sidebar Trigger */}
          <div className="md:hidden fixed top-4 left-4 z-50">
            <SidebarTrigger className="bg-background border shadow-md" />
          </div>
          
          <div className="container mx-auto px-3 md:px-4 pt-20 md:pt-24 pb-12 md:pb-16">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
          
          <Footer />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
