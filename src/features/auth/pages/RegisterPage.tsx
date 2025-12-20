import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '@core/api/auth.api';
import { Button, Input, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@shared/components';
import { AlertCircle, CheckCircle } from 'lucide-react';

export const RegisterPage = () => {
  const [step, setStep] = useState<'tenant' | 'admin'>('tenant');
  const [tenantName, setTenantName] = useState('');
  const [tenantId, setTenantId] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleTenantSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authApi.createTenant({ name: tenantName });
      setTenantId(response.id);
      setSuccess('Tenant created successfully! Now create your admin account.');
      setStep('admin');
    } catch (err: any) {
      setError(err.message || 'Failed to create tenant.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      await authApi.registerAdmin({ username, password, tenantId });
      setSuccess('Admin account created successfully! You can now login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to create admin account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create Your Family Tree</CardTitle>
          <CardDescription>
            {step === 'tenant' 
              ? 'Step 1: Create your family tenant' 
              : 'Step 2: Create admin account'}
          </CardDescription>
        </CardHeader>

        {step === 'tenant' ? (
          <form onSubmit={handleTenantSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <p className="text-sm">{error}</p>
                </div>
              )}
              
              {success && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-green-500/10 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <p className="text-sm">{success}</p>
                </div>
              )}

              <Input
                label="Family Name"
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                placeholder="Smith Family"
                required
                disabled={isLoading}
                helperText="This will be the name of your family tree"
              />
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Create Tenant
              </Button>
              
              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </div>
            </CardFooter>
          </form>
        ) : (
          <form onSubmit={handleAdminSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <p className="text-sm">{error}</p>
                </div>
              )}
              
              {success && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-green-500/10 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <p className="text-sm">{success}</p>
                </div>
              )}

              <Input
                label="Email"
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@example.com"
                required
                disabled={isLoading}
              />
              
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
                helperText="Minimum 8 characters"
              />
              
              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
              />
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Create Admin Account
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
};
