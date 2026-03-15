import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  Tractor, Users, MessageSquare, Wheat, Store, CloudRain, Lightbulb 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function FarmerDashboard() {
  const { currentUser } = useAuth();
  
  // Mock data for Farmer
  const stats = [
    { title: 'Active Rentals', value: 2, icon: Tractor, color: 'text-blue-500' },
    { title: 'Pending Labor', value: 4, icon: Users, color: 'text-accent-yellow' },
    { title: 'Unread Messages', value: 3, icon: MessageSquare, color: 'text-red-500' },
    { title: 'Active Crop Listings', value: 5, icon: Wheat, color: 'text-secondary-green' },
  ];

  const quickLinks = [
    { title: 'Rent Equipment', path: '/equipment', icon: Tractor, desc: 'Find tractors & tools' },
    { title: 'Hire Laborers', path: '/labor/farmer', icon: Users, desc: 'Post new job requirements' },
    { title: 'Marketplace', path: '/marketplace', icon: Store, desc: 'Buy seeds & fertilizers' },
    { title: 'Sell Crops', path: '/crops/farmer', icon: Wheat, desc: 'List your harvest' }
  ];

  return (
    <div className="space-y-6">
      {/* Subsidies Notification Banner */}
      <div className="bg-yellow-100 border border-yellow-300 rounded-xl overflow-hidden py-4 w-full relative group shadow-sm">
        <div className="whitespace-nowrap animate-marquee inline-block font-semibold text-lg text-yellow-900 group-hover:[animation-play-state:paused]">
          <span className="mx-8">🌾 NEW: Government announces 50% subsidy on solar water pumps for small-scale farmers!</span>
          <span className="mx-8">•</span>
          <span className="mx-8">📢 Update: Apply for the PM-KISAN scheme the deadline has been extended to November 30th.</span>
          <span className="mx-8">•</span>
          <span className="mx-8">💰 Grants available for purchasing organic fertilizers. Contact your local agriculture department.</span>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-xl bg-primary-green p-8 text-white shadow-md">
        <div className="absolute right-0 top-0 opacity-20 hidden md:block">
          <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M47.7,-57.2C59.9,-44.6,67.5,-27.3,71.1,-9.1C74.6,9.2,74.1,28.3,64.4,42.7C54.7,57,35.8,66.6,15.9,71.5C-4,76.5,-25,76.9,-42.6,68.4C-60.3,60,-74.6,42.8,-80.1,22.6C-85.7,2.4,-82.5,-20.7,-70.7,-37.2C-58.9,-53.8,-38.5,-63.9,-20.4,-67.2C-2.3,-70.5,13.6,-66.9,47.7,-57.2Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold font-poppins">Welcome back, {currentUser?.name}!</h1>
          <p className="mt-2 text-green-100 font-inter">Here's what's happening on your farm today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx}>
              <CardContent className="flex items-center p-6">
                <div className={`mr-4 rounded-full p-3 bg-gray-50 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold font-poppins text-earth-brown">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Feed / Activity */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {[
                  { id: 1, text: 'You hired Mike Thompson for Tractor Driving.', time: '2 hours ago' },
                  { id: 2, text: 'Equipment Rent: John Deere Tractor confirmed.', time: 'Yesterday' },
                  { id: 3, text: 'AgriCorp Dealership viewed your Wheat listing.', time: 'Mar 10' },
                ].map(activity => (
                  <li key={activity.id} className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="mt-1 h-2 w-2 rounded-full bg-primary-green flex-shrink-0" />
                    <div>
                      <p className="text-sm text-earth-brown">{activity.text}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickLinks.map(link => {
                const Icon = link.icon;
                return (
                  <Link key={link.title} to={link.path} className="group block rounded-lg border border-gray-200 p-4 hover:border-primary-green hover:bg-green-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-light-bg p-2 group-hover:bg-white">
                        <Icon className="h-5 w-5 text-primary-green" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-earth-brown">{link.title}</h4>
                        <p className="text-xs text-gray-500">{link.desc}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar Widgets */}
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-semibold text-blue-800">Weather (Mock)</h3>
                  <p className="text-3xl font-bold text-blue-900 mt-2">72°F</p>
                  <p className="text-sm text-blue-700">Partly Cloudy</p>
                </div>
                <CloudRain className="h-10 w-10 text-blue-500" />
              </div>
              <div className="mt-4 flex flex-col gap-1 text-xs text-blue-800">
                <p>Humidity: 65%</p>
                <p>Precipitation: 10%</p>
                <p>Wind: 8 mph</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent-yellow/10 border-accent-yellow/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-yellow-600" />
                <h3 className="font-semibold text-yellow-800">Crop Tip of the Day</h3>
              </div>
              <p className="text-sm text-yellow-900">
                Consider checking the nitrogen levels in field B. The recent rains might have washed away some nutrients. You can consult an Expert if needed!
              </p>
              <Link to="/ai-chat">
                <button className="mt-4 w-full text-xs font-semibold bg-white text-yellow-700 py-2 rounded shadow-sm hover:bg-yellow-50">
                  Ask AI Assistant
                </button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
