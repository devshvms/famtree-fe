import { ReactNode, useState } from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '@core/context/AuthContext';
import { useTheme } from '@core/context/ThemeContext';
import { LogOut, Palette, Menu } from 'lucide-react';
import { UserRole } from '@core/types/auth.types';
import { Theme } from '@core/types/common.types';

interface LayoutProps {
  children?: ReactNode;
}

const themeOptions: { value: Theme; label: string; emoji: string }[] = [
  { value: 'legacy', label: 'Legacy (Default)', emoji: '💎' },
  { value: 'heritage', label: 'Heritage (Sepia)', emoji: '📜' },
  { value: 'midnight', label: 'Midnight (Dark)', emoji: '🌙' },
  { value: 'forest', label: 'Forest (Nature)', emoji: '🌲' },
  { value: 'velvet', label: 'Velvet (High Contrast)', emoji: '✨' },
];

export const Layout = ({ children }: LayoutProps) => {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isTenantAdmin = user?.roles.includes(UserRole.TENANT_ADMIN);

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-primary">FamTree</span>
              </Link>
              
              {isAuthenticated && (
                <div className="hidden md:flex ml-10 space-x-4">
                  <Link to="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Dashboard
                  </Link>
                  {isTenantAdmin && (
                    <>
                      <Link to="/dashboard/users" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                        Users
                      </Link>
                      <Link to="/dashboard/audit-logs" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                        Audit Logs
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {!isAuthenticated ? (
                <div className="hidden md:flex space-x-2">
                  <Link to="/sample-tree" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Try Demo
                  </Link>
                  <Link to="/getting-started" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Get Started
                  </Link>
                  <Link to="/documentation" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Docs
                  </Link>
                  <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                    Register
                  </Link>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">
                    {user?.username}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}

              <div className="relative">
                <button
                  onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                  className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="Select theme"
                >
                  <Palette className="h-5 w-5" />
                </button>
                
                {themeDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-black/20" 
                      onClick={() => setThemeDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-card border-2 border-border rounded-lg shadow-2xl z-50 py-1">
                      {themeOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setTheme(option.value);
                            setThemeDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors flex items-center gap-2 ${
                            theme === option.value ? 'bg-primary/10 font-medium' : ''
                          }`}
                        >
                          <span>{option.emoji}</span>
                          <span>{option.label}</span>
                          {theme === option.value && (
                            <span className="ml-auto text-primary">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Toggle menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Dashboard
                  </Link>
                  {isTenantAdmin && (
                    <>
                      <Link to="/dashboard/users" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                        Users
                      </Link>
                      <Link to="/dashboard/audit-logs" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                        Audit Logs
                      </Link>
                    </>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/sample-tree" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Try Demo
                  </Link>
                  <Link to="/getting-started" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Get Started
                  </Link>
                  <Link to="/documentation" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Docs
                  </Link>
                  <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children || <Outlet />}
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              2026 FamTree. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/getting-started" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Getting Started
              </Link>
              <Link to="/documentation" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Documentation
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
