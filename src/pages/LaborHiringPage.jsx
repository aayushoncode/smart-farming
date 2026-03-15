import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { laborJobs, workers } from '../data/laborJobs';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MapPin, Calendar, Clock, DollarSign, Users, MessageSquare } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';

export function LaborHiringPage() {
  const { currentUser } = useAuth();
  
  // In a real app, this would be strictly tied to currentUser.role
  const isFarmer = currentUser?.role === 'Farmer';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-poppins text-primary-green">
          {isFarmer ? 'Hire Laborers' : 'Find Farm Jobs'}
        </h1>
        <p className="text-gray-500 font-inter mt-1">
          {isFarmer ? 'Post jobs and connect with skilled agricultural workers.' : 'Browse available agricultural jobs in your area.'}
        </p>
      </div>

      {isFarmer ? <FarmerView /> : <WorkerView />}
    </div>
  );
}

function FarmerView() {
  const [jobs, setJobs] = useState(laborJobs);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const { addToast } = useNotification();
  
  const [formData, setFormData] = useState({
    title: '', location: '', startDate: '', duration: '', wagePerDay: '', workersNeeded: ''
  });

  const handlePostJob = (e) => {
    e.preventDefault();
    const newJob = {
      id: Date.now(),
      ...formData,
      wagePerDay: Number(formData.wagePerDay),
      workersNeeded: Number(formData.workersNeeded),
      workersApplied: 0,
      farmer: 'John Deere' // Mock current user
    };
    setJobs([newJob, ...jobs]);
    setIsPostModalOpen(false);
    setFormData({ title: '', location: '', startDate: '', duration: '', wagePerDay: '', workersNeeded: '' });
    addToast('Job posted successfully!');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <Button onClick={() => setIsPostModalOpen(true)}>Post New Job</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(job => (
          <Card key={job.id} className="flex flex-col border-earth-brown/10">
            <CardContent className="pt-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-earth-brown font-poppins line-clamp-1">{job.title}</h3>
                <Badge variant={job.workersApplied > 0 ? 'primary' : 'default'}>
                  {job.workersApplied} Applicants
                </Badge>
              </div>
              
              <div className="space-y-3 text-sm text-gray-600 font-inter">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /> {job.location}</div>
                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-gray-400" /> Starts: {new Date(job.startDate).toLocaleDateString()}</div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> {job.duration}</div>
                <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> ${job.wagePerDay}/day</div>
                <div className="flex items-center gap-2"><Users className="w-4 h-4 text-gray-400" /> {job.workersNeeded} workers needed</div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button variant="outline" className="w-full">View Applicants</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} title="Post a New Job">
        <form onSubmit={handlePostJob} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Job Title</label>
            <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Tomato Harvesting" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Location</label>
            <Input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. Field 4, Iowa" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Start Date</label>
              <Input type="date" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Duration</label>
              <Input required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="e.g. 2 weeks" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Wage ($/day)</label>
              <Input type="number" required min="1" value={formData.wagePerDay} onChange={e => setFormData({...formData, wagePerDay: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Workers Needed</label>
              <Input type="number" required min="1" value={formData.workersNeeded} onChange={e => setFormData({...formData, workersNeeded: e.target.value})} />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => setIsPostModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Post Job</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function WorkerView() {
  const { addToast } = useNotification();

  const handleApply = (jobTitle) => {
    addToast(`Successfully applied for ${jobTitle}! The farmer will review your profile.`);
  };

  return (
    <div className="space-y-8">
      {/* Worker Profile Card */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-100">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <img src="https://i.pravatar.cc/150?u=current_worker" alt="My Profile" className="w-24 h-24 rounded-full border-4 border-white shadow-sm" />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-earth-brown font-poppins">Your Profile</h2>
            <p className="text-gray-600 mb-2">General Laborer & Harvester • 5 Years Exp</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              <Badge variant="success">Tractor Driving</Badge>
              <Badge variant="success">Irrigation</Badge>
              <Badge variant="success">Harvesting</Badge>
            </div>
          </div>
          <Button variant="outline" className="shrink-0 bg-white">Edit Profile</Button>
        </CardContent>
      </Card>

      <h2 className="text-xl font-bold font-poppins text-earth-brown">Available Jobs in your area</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {laborJobs.map(job => (
          <Card key={job.id} className="flex flex-col border-earth-brown/10 hover:border-primary-green transition-colors">
            <CardContent className="pt-6 flex-1">
              <h3 className="font-bold text-lg text-earth-brown font-poppins mb-2 line-clamp-1">{job.title}</h3>
              <p className="text-sm font-medium text-primary-green mb-4">Posted by: {job.farmer}</p>
              
              <div className="space-y-2 text-sm text-gray-600 font-inter">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> Wage:</span>
                  <span className="font-semibold text-gray-900">${job.wagePerDay}/day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /> Location:</span>
                  <span className="text-gray-900">{job.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-gray-400" /> Starts:</span>
                  <span className="text-gray-900">{new Date(job.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> Duration:</span>
                  <span className="text-gray-900">{job.duration}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex gap-2">
              <Button className="flex-1" onClick={() => handleApply(job.title)}>Apply Now</Button>
              <Button variant="outline" size="icon" title="Message Farmer" className="text-primary-green">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
