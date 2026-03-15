import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Sprout } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Farmer');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useNotification();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please enter both email and password', 'error');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      login(role);
      addToast(`Successfully logged in as ${role}!`);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-light-bg px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center">
          <Link to="/" className="flex items-center gap-2">
            <Sprout className="h-12 w-12 text-primary-green" />
          </Link>
          <h2 className="mt-6 text-center text-3xl font-extrabold font-poppins text-earth-brown">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link to="/register" className="font-medium text-primary-green hover:text-green-800">
              create a new account
            </Link>
          </p>
        </div>

        <Card className="mt-8 border-t-4 border-t-primary-green shadow-lg">
          <CardContent className="pt-8">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Select Role</label>
                <select 
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-green"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="Farmer">Farmer</option>
                  <option value="Expert Farmer">Expert Farmer</option>
                  <option value="Dealer">Crop Dealer</option>
                  <option value="Worker">Laborer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Email address</label>
                <Input 
                  type="email" 
                  autoComplete="email" 
                  required 
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Password</label>
                <Input 
                  type="password" 
                  autoComplete="current-password" 
                  required 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary-green focus:ring-primary-green"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-primary-green hover:text-green-800">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <Button type="submit" className="w-full text-lg h-12">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
