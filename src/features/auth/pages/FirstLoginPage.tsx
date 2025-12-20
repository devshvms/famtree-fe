import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '@core/api/auth.api';
import { Button, Input, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@shared/components';
import { AlertCircle, CheckCircle } from 'lucide-react';

type Step = 'pin' | 'otp' | 'password' | 'success';

export const FirstLoginPage = () => {
  const [step, setStep] = useState<Step>('pin');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authApi.firstLogin({ email, pin });
      setSuccess(response.message);
      setStep('otp');
    } catch (err: any) {
      setError(err.message || 'Invalid PIN. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authApi.verifyOtp({ email, otp });
      setSuccess(response.message);
      setStep('password');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await authApi.setPassword({ email, newPassword });
      setSuccess(response.message);
      setStep('success');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to set password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setIsLoading(true);

    try {
      await authApi.resendOtp(email);
      setSuccess('OTP resent successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>First Time Login</CardTitle>
          <CardDescription>
            {step === 'pin' && 'Enter your email and PIN from the welcome email'}
            {step === 'otp' && 'Enter the OTP sent to your email'}
            {step === 'password' && 'Set your permanent password'}
            {step === 'success' && 'Account activated successfully!'}
          </CardDescription>
        </CardHeader>

        {step === 'pin' && (
          <form onSubmit={handlePinSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                required
                disabled={isLoading}
              />
              
              <Input
                label="PIN"
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="123456"
                required
                disabled={isLoading}
                helperText="6-digit PIN from your welcome email"
              />
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Continue
              </Button>
              
              <div className="text-center text-sm text-muted-foreground">
                <Link to="/login" className="text-primary hover:underline">
                  Back to login
                </Link>
              </div>
            </CardFooter>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit}>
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
                label="OTP"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                required
                disabled={isLoading}
                helperText="6-digit OTP sent to your email"
              />
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Verify OTP
              </Button>
              
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-sm text-primary hover:underline"
                disabled={isLoading}
              >
                Resend OTP
              </button>
            </CardFooter>
          </form>
        )}

        {step === 'password' && (
          <form onSubmit={handlePasswordSubmit}>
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
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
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
            
            <CardFooter>
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Set Password
              </Button>
            </CardFooter>
          </form>
        )}

        {step === 'success' && (
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 p-3 rounded-md bg-green-500/10 text-green-600">
              <CheckCircle className="h-4 w-4" />
              <p className="text-sm">Your account has been activated! Redirecting to login...</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};
