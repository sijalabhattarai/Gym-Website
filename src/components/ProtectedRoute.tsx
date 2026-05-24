
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

const ProtectedRoute = ({ children, requireAdmin = false }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();
  const { data: userProfile, isLoading: profileLoading, error: profileError } = useUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('ProtectedRoute - user:', user?.email, 'profile:', userProfile, 'loading:', loading, 'profileLoading:', profileLoading, 'requireAdmin:', requireAdmin);
    
    if (!loading && !profileLoading) {
      if (!user) {
        console.log('No user, redirecting to login');
        navigate('/login');
        return;
      }

      // If we have a user and userProfile (even if it's a default one), proceed with role checks
      if (userProfile) {
        console.log('User profile found, role:', userProfile.role);
        
        if (requireAdmin && userProfile.role !== 'admin') {
          console.log('User is not admin, redirecting to member dashboard');
          navigate('/member-dashboard');
          return;
        }
        
        // Role-based redirect logic
        if (userProfile.role === 'admin' && window.location.pathname === '/member-dashboard') {
          console.log('Admin user on member dashboard, redirecting to admin dashboard');
          navigate('/admin-dashboard');
          return;
        }
        
        if (userProfile.role !== 'admin' && window.location.pathname === '/admin-dashboard') {
          console.log('Member user on admin dashboard, redirecting to member dashboard');
          navigate('/member-dashboard');
          return;
        }
      }
      // If no userProfile but we have a user, allow access for now (the hook will handle creating defaults)
    }
  }, [user, userProfile, loading, profileLoading, navigate, requireAdmin, profileError]);

  // Show loading spinner while checking authentication
  if (loading || profileLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Don't render if no user
  if (!user) {
    return null;
  }

  // Don't render if requiring admin but user is not admin (and we have profile data)
  if (requireAdmin && userProfile && userProfile.role !== 'admin') {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
