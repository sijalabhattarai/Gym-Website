
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useToast } from '@/hooks/use-toast';
import { scrollToTop } from '@/hooks/useScrollToTop';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { data: userProfile } = useUserProfile();
  const { toast } = useToast();

  const navigationItems = [
    { name: 'Home', path: '/' },
    { name: 'Membership', path: '/membership' },
    { name: 'Classes', path: '/classes' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });
    }
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    scrollToTop();
  };

  const getDashboardLink = () => {
    if (userProfile?.role === 'admin') {
      return '/admin-dashboard';
    }
    return '/member-dashboard';
  };

  const getDashboardLabel = () => {
    if (userProfile?.role === 'admin') {
      return 'Admin Dashboard';
    }
    return 'Dashboard';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" onClick={handleLinkClick} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <img
              src="/logo/logo.png"
              alt="FitZone Logo"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-xl font-bold text-foreground">FitZone</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 group ${location.pathname === item.path
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                {item.name}
                <span
                  className={`absolute left-0 bottom-0 h-0.5 bg-primary transition-all duration-300 ease-out ${location.pathname === item.path
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                    }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to={getDashboardLink()} onClick={handleLinkClick}>
                  <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                    {getDashboardLabel()}
                  </Button>
                </Link>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="border-border hover:bg-muted"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" onClick={handleLinkClick}>
                  <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                    Login
                  </Button>
                </Link>
                <Link to="/signup" onClick={handleLinkClick}>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Join Now
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={`relative py-2 text-sm font-medium transition-colors inline-block ${location.pathname === item.path
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  {item.name}
                  {location.pathname === item.path && (
                    <span className="absolute left-0 bottom-0 h-0.5 w-full bg-primary" />
                  )}
                </Link>
              ))}

              <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                {user ? (
                  <>
                    <Link to={getDashboardLink()} onClick={handleLinkClick}>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-foreground hover:text-primary">
                        {getDashboardLabel()}
                      </Button>
                    </Link>
                    <Button
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                      variant="outline"
                      size="sm"
                      className="w-full border-border hover:bg-muted"
                    >
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={handleLinkClick}>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-foreground hover:text-primary">
                        Login
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={handleLinkClick}>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Join Now
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
