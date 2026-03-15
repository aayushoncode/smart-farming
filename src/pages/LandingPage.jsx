import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Sprout, Users, Store, MessagesSquare, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

export function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Subsidies Notification Banner */}
      <div className="bg-yellow-100 border-b border-yellow-300 overflow-hidden py-4 w-full relative group">
        <div className="whitespace-nowrap animate-marquee inline-block font-semibold text-lg text-yellow-900 group-hover:[animation-play-state:paused]">
          <span className="mx-8">🌾 NEW: Government announces 50% subsidy on solar water pumps for small-scale farmers!</span>
          <span className="mx-8">•</span>
          <span className="mx-8">📢 Update: Apply for the PM-KISAN scheme the deadline has been extended to November 30th.</span>
          <span className="mx-8">•</span>
          <span className="mx-8">💰 Grants available for purchasing organic fertilizers. Contact your local agriculture department.</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-earth-brown text-white pb-20 pt-32 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
            alt="Farming background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <Sprout className="w-16 h-16 text-accent-yellow mb-6" />
          <h1 className="text-4xl font-extrabold font-poppins tracking-tight sm:text-5xl lg:text-6xl">
            Empowering the Future of <span className="text-primary-green">Farming</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-gray-200">
            Connect with experts, rent equipment, hire laborers, and sell your crops directly to dealers. The all-in-one Smart Farming Support Platform.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/register">
              <Button size="lg" variant="primary" className="w-full sm:w-auto font-bold text-lg px-8">Join as Farmer</Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="accent" className="w-full sm:w-auto font-bold text-lg px-8">Join as Expert</Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-bold text-lg px-8 bg-white/10 text-white border-white/20 hover:bg-white/20">Join as Dealer</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-light-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-poppins text-earth-brown sm:text-4xl">Everything you need to grow</h2>
            <p className="mt-4 text-lg text-gray-600">Powerful tools designed specifically for modern agriculture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Store className="w-8 h-8 text-primary-green" />}
              title="Agricultural Market"
              description="Buy seeds, fertilizers, and tools from trusted sellers at competitive prices."
            />
            <FeatureCard 
              icon={<Users className="w-8 h-8 text-secondary-green" />}
              title="Labor Hiring"
              description="Find skilled workers for harvesting, planting, and maintenance when you need them."
            />
            <FeatureCard 
              icon={<MessagesSquare className="w-8 h-8 text-accent-yellow" />}
              title="Expert Consultation"
              description="Connect with agricultural experts for advice on pests, diseases, and optimal crop yield."
            />
            <FeatureCard 
              icon={<CheckCircle className="w-8 h-8 text-primary-green" />}
              title="Direct Selling"
              description="List your crops and negotiate directly with verified dealers."
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-poppins text-earth-brown sm:text-4xl mb-12">Trusted by Farmers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="John Deere"
              role="Wheat Farmer"
              avatar="https://i.pravatar.cc/150?u=1"
              quote="This platform changed how I hire help for the harvest season. It's so easy!"
            />
            <TestimonialCard 
              name="Emma Watson"
              role="Organic Grower"
              avatar="https://i.pravatar.cc/150?u=5"
              quote="I found an expert who saved my tomato crop from a severe blight. Invaluable."
            />
            <TestimonialCard 
              name="AgriCorp Dealership"
              role="Crop Dealer"
              avatar="https://i.pravatar.cc/150?u=3"
              quote="We source high-quality grains directly from farmers now. Better prices for everyone."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-earth-brown text-gray-300 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="w-6 h-6 text-primary-green" />
            <span className="text-xl font-bold font-poppins text-white">SmartFarming</span>
          </div>
          <p>&copy; 2026 Smart Farming Support Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <Card className="border-none shadow-md hover:-translate-y-1 transition-transform duration-300 bg-white">
      <CardContent className="pt-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-light-bg">
          {icon}
        </div>
        <h3 className="text-xl font-semibold font-poppins text-earth-brown mb-2">{title}</h3>
        <p className="text-gray-600 font-inter leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function TestimonialCard({ name, role, avatar, quote }) {
  return (
    <Card className="bg-light-bg border-none">
      <CardContent className="pt-6">
        <p className="italic text-gray-700 mb-6">"{quote}"</p>
        <div className="flex items-center justify-center gap-3">
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
          <div className="text-left">
            <p className="font-semibold text-earth-brown">{name}</p>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
