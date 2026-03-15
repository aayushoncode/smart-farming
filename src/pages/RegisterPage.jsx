import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { Sprout } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Farmer',
    location: ''
  });
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useNotification();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      login(formData.role);
      addToast(`Account created! Logged in as ${formData.role}`);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-light-bg px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center">
          <Link to="/" className="flex items-center gap-2">
            <Sprout className="h-12 w-12 text-primary-green" />
          </Link>
          <h2 className="mt-6 text-center text-3xl font-extrabold font-poppins text-earth-brown">
            Join SmartFarming
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary-green hover:text-green-800">
              Sign in
            </Link>
          </p>
        </div>

        <Card className="mt-8 border-t-4 border-t-accent-yellow shadow-lg">
          <CardContent className="pt-8">
            <form className="space-y-4" onSubmit={handleRegister}>
              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">I am a...</label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {['Farmer', 'Expert Farmer', 'Dealer', 'Worker'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, role: r }))}
                      className={`px-2 py-2 text-xs font-semibold rounded-md border ${
                        formData.role === r 
                        ? 'bg-primary-green text-white border-primary-green' 
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {r.replace(' ', '\n')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Full Name</label>
                <Input 
                  name="name"
                  type="text" 
                  required 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Email address</label>
                <Input 
                  name="email"
                  type="email" 
                  required 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-earth-brown mb-1">Location</label>
                <Input 
                  name="location"
                  type="text" 
                  required 
                  placeholder="e.g. Iowa, USA"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-earth-brown mb-1">Password</label>
                  <Input 
                    name="password"
                    type="password" 
                    required 
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-earth-brown mb-1">Confirm Info</label>
                  <Input 
                    name="confirmPassword"
                    type="password" 
                    required 
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <Button type="submit" variant="accent" className="w-full text-lg h-12 mt-4">
                Create Account
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
