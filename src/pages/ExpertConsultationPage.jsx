import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { experts } from '../data/experts';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Search, Star, Video, MessageSquare, Calendar as CalendarIcon, Clock, CheckCircle, ChevronLeft } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export function ExpertConsultationPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  const { addToast } = useNotification();
  const location = useLocation();
  const isAppointmentsView = location.pathname.includes('/appointments');
  const navigate = useNavigate();

  // Booking details
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState('Video Call');

  const filteredExperts = experts.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBook = (expert) => {
    setSelectedExpert(expert);
    setIsBookingOpen(true);
    setBookingSuccess(false);
    setDate('');
    setTime('');
  };

  const confirmBooking = (e) => {
    e.preventDefault();
    if (!date || !time) {
      addToast('Please select date and time', 'error');
      return;
    }
    setBookingSuccess(true);
    addToast('Consultation successfully booked!');
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setBookingSuccess(false);
    if (bookingSuccess) navigate('/experts/appointments');
  };

  // Mock Appointments Data (could use state in real app)
  const upcomingAppointments = [
    { id: 1, expert: experts[0], date: '2026-03-15', time: '10:00 AM', type: 'Video Call', status: 'Upcoming' },
    { id: 2, expert: experts[3], date: '2026-03-18', time: '02:30 PM', type: 'Chat', status: 'Upcoming' },
  ];
  
  const pastAppointments = [
    { id: 3, expert: experts[1], date: '2026-02-28', time: '11:00 AM', type: 'Video Call', status: 'Completed' },
  ];

  if (isAppointmentsView) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/experts" className="p-2 rounded-full hover:bg-gray-200 transition-colors">
            <ChevronLeft className="w-6 h-6 text-earth-brown" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold font-poppins text-primary-green">My Appointments</h1>
            <p className="text-gray-500 font-inter mt-1">Manage your upcoming and past expert consultations.</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold font-poppins text-earth-brown">Upcoming</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingAppointments.map((apt) => (
              <Card key={apt.id} className="border-l-4 border-l-accent-yellow shadow-sm">
                <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
                  <img src={apt.expert.avatar} alt={apt.expert.name} className="w-16 h-16 rounded-full object-cover shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-bold text-earth-brown">{apt.expert.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{apt.expert.specialization}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-700">
                      <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4 text-primary-green" /> {apt.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-primary-green" /> {apt.time}</span>
                      <span className="flex items-center gap-1"><Video className="w-4 h-4 text-primary-green" /> {apt.type}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <Button size="sm" variant="outline">Reschedule</Button>
                    <Button size="sm" variant="primary">Join Call</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4 mt-8">
          <h2 className="text-xl font-bold font-poppins text-earth-brown">Past Consultations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastAppointments.map((apt) => (
              <Card key={apt.id} className="border-none shadow-sm bg-gray-50">
                <CardContent className="p-4 flex gap-4 opacity-80">
                   <img src={apt.expert.avatar} alt={apt.expert.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                   <div>
                     <h3 className="font-bold text-earth-brown text-sm">{apt.expert.name}</h3>
                     <p className="text-xs text-gray-500">{apt.date} • {apt.type}</p>
                     <p className="text-xs font-semibold text-green-700 mt-1">Completed</p>
                   </div>
                   <div className="ml-auto">
                     <Button size="sm" variant="outline" className="text-xs">Leave Review</Button>
                   </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Main Discovery View
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-primary-green">Expert Consultation</h1>
          <p className="text-gray-500 font-inter mt-1">Get personalized advice from certified agricultural specialists.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/experts/appointments">
             <Button variant="outline" className="w-full sm:w-auto font-bold bg-green-50 text-primary-green border-green-200">
               My Appointments
             </Button>
          </Link>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name or specialty..." 
              className="pl-9 w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredExperts.map(expert => (
          <Card key={expert.id} className="flex flex-col bg-white border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <img src={expert.avatar} alt={expert.name} className="w-20 h-20 rounded-full object-cover border-4 border-light-bg" />
                  <div className="absolute bottom-0 right-0 bg-green-500 w-4 h-4 rounded-full border-2 border-white" title="Online" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg font-poppins text-earth-brown leading-tight mb-1">{expert.name}</h3>
                  <p className="text-sm font-medium text-primary-green mb-2">{expert.specialization}</p>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 font-inter">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-accent-yellow text-accent-yellow" />
                      {expert.rating}
                    </span>
                    <span>•</span>
                    <span>{expert.experience} exp</span>
                    <span>•</span>
                    <span className="font-semibold">${expert.fee}/hr</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
              <Button className="flex-1 text-sm h-10" onClick={() => handleBook(expert)}>
                <Video className="w-4 h-4 mr-2" /> Book Call
              </Button>
              <Button variant="outline" className="text-sm h-10 w-12 px-0 text-primary-green" title="Chat Now">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredExperts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No experts found matching your search criteria.</p>
        </div>
      )}

      {/* Booking Modal */}
      <Modal isOpen={isBookingOpen} onClose={closeBooking} title={bookingSuccess ? 'Booking Confirmed' : 'Schedule Consultation'}>
        {bookingSuccess ? (
          <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-primary-green" />
            <h3 className="text-xl font-bold font-poppins text-earth-brown">Awesome!</h3>
            <p className="text-gray-600">
              Your {type.toLowerCase()} with {selectedExpert?.name} has been scheduled for {date} at {time}.
            </p>
            <Button onClick={closeBooking} className="mt-4 w-full">View Appointments</Button>
          </div>
        ) : selectedExpert && (
          <form onSubmit={confirmBooking} className="space-y-6 mt-2">
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
               <img src={selectedExpert.avatar} alt="Expert" className="w-12 h-12 rounded-full" />
               <div>
                  <p className="font-semibold text-earth-brown">{selectedExpert.name}</p>
                  <p className="text-sm text-gray-500">Consultation Fee: <span className="text-primary-green font-bold">${selectedExpert.fee}</span></p>
               </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-earth-brown">Consultation Type</label>
              <div className="grid grid-cols-2 gap-3">
                {['Video Call', 'Chat', 'Audio Call', 'In-Person (Free Initial)'].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`px-3 py-2 text-sm font-medium rounded-md border text-center transition-colors
                      ${type === t ? 'border-primary-green bg-green-50 text-primary-green' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}
                    `}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-earth-brown">Date</label>
                <div className="relative">
                  <Input type="date" required value={date} onChange={e => setDate(e.target.value)} className="pl-9" />
                  <CalendarIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-earth-brown">Time</label>
                <div className="relative">
                  <Input type="time" required value={time} onChange={e => setTime(e.target.value)} className="pl-9" />
                  <Clock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8 border-t border-gray-100 pt-4">
              <Button type="button" variant="ghost" onClick={closeBooking}>Cancel</Button>
              <Button type="submit" variant="primary">Confirm & Pay</Button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
}
