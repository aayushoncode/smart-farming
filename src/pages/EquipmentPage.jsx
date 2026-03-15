import React, { useState } from 'react';
import { equipment } from '../data/equipment';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { MapPin, User, CalendarDays, Info } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export function EquipmentPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEq, setSelectedEq] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToast } = useNotification();

  // Booking details
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredEq = equipment.filter(eq => 
    eq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    eq.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const days = calculateDays();
  const totalCost = selectedEq ? days * selectedEq.pricePerDay : 0;

  const handleBookClick = (eq) => {
    setSelectedEq(eq);
    setIsModalOpen(true);
    setStartDate('');
    setEndDate('');
  };

  const confirmBooking = () => {
    if (!startDate || !endDate) {
      addToast('Please select both start and end dates.', 'error');
      return;
    }
    addToast(`Successfully booked ${selectedEq.name} for ${days} days!`);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-primary-green">Equipment Rental</h1>
          <p className="text-gray-500 font-inter mt-1">Rent high-quality agricultural machinery and tools.</p>
        </div>
        <input
          type="text"
          placeholder="Search equipment or location..."
          className="rounded-md border border-gray-300 px-4 py-2 focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green sm:w-80 font-inter text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredEq.map(eq => (
          <Card key={eq.id} className="flex flex-col border-none shadow-md overflow-hidden bg-white">
            <div className="relative h-48 w-full">
              <img src={eq.image} alt={eq.name} className="h-full w-full object-cover" />
              <div className="absolute top-2 right-2">
                <Badge variant={eq.available ? 'success' : 'danger'}>
                  {eq.available ? 'Available' : 'Currently Rented'}
                </Badge>
              </div>
            </div>
            <CardContent className="flex-1 p-4">
              <h3 className="text-lg font-bold font-poppins text-earth-brown mb-1 line-clamp-1">{eq.name}</h3>
              <p className="text-xl font-semibold text-primary-green mb-3">${eq.pricePerDay}<span className="text-sm font-normal text-gray-500">/day</span></p>
              
              <div className="space-y-2 text-sm text-gray-600 font-inter">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span>{eq.owner}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{eq.location}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button 
                className="w-full font-bold" 
                disabled={!eq.available}
                onClick={() => handleBookClick(eq)}
              >
                {eq.available ? 'Book Now' : 'Not Available'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredEq.length === 0 && (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl shadow-sm">
          <Info className="h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-poppins font-medium text-gray-900">No equipment found</h3>
          <p className="text-gray-500 font-inter">Try adjusting your search terms.</p>
        </div>
      )}

      {/* Booking Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Book Equipment"
      >
        {selectedEq && (
          <div className="space-y-4">
            <div className="flex gap-4 p-3 bg-gray-50 rounded-md">
              <img src={selectedEq.image} alt={selectedEq.name} className="h-16 w-16 object-cover rounded-md" />
              <div>
                <h4 className="font-semibold text-earth-brown">{selectedEq.name}</h4>
                <p className="text-primary-green font-medium">${selectedEq.pricePerDay} / day</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-md border border-gray-300 pl-10 pr-3 py-2 text-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green"
                  />
                  <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-md border border-gray-300 pl-10 pr-3 py-2 text-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green"
                  />
                  <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>

            {startDate && endDate && (
              <div className="bg-green-50 p-4 rounded-md border border-green-100 flex justify-between items-center mt-4">
                <div>
                  <p className="text-sm font-medium text-green-800">Rental Duration</p>
                  <p className="text-xs text-green-600">{days} day(s)</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-800">Total Cost</p>
                  <p className="text-2xl font-bold font-poppins text-primary-green">${totalCost}</p>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={confirmBooking}>Confirm Booking</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
