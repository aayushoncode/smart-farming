import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { crops } from '../data/crops';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { Leaf, DollarSign, Scale, Handshake, MessageSquare } from 'lucide-react';

export function CropDealerPage() {
  const { currentUser } = useAuth();
  
  // Real app logic: const isFarmer = currentUser?.role === 'Farmer';
  // For demonstration, we allow viewing both based on route, or toggle here.
  // We'll use a local toggle to make it easy to test both views without re-logging in.
  const [viewMode, setViewMode] = useState(currentUser?.role === 'Dealer' ? 'dealer' : 'farmer');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-primary-green">Crop Exchange</h1>
          <p className="text-gray-500 font-inter mt-1">Direct marketplace connecting farmers and verified crop dealers.</p>
        </div>
        
        {/* Toggle just for demo purposes to switch roles easily */}
        <div className="bg-gray-100 p-1 rounded-lg flex shadow-inner">
          <button 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${viewMode === 'farmer' ? 'bg-white shadow text-earth-brown' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setViewMode('farmer')}
          >
            Farmer View
          </button>
          <button 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${viewMode === 'dealer' ? 'bg-white shadow text-earth-brown' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setViewMode('dealer')}
          >
            Dealer View
          </button>
        </div>
      </div>

      {viewMode === 'farmer' ? <FarmerCropView /> : <DealerCropView />}
    </div>
  );
}

function FarmerCropView() {
  const [myListings, setMyListings] = useState(crops);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const { addToast } = useNotification();
  
  const [formData, setFormData] = useState({
    name: '', type: 'Grains', quantity: '', expectedPrice: '', description: ''
  });

  const handleListCrop = (e) => {
    e.preventDefault();
    const newListing = {
      id: Date.now(),
      farmer: 'Current Farmer',
      ...formData,
      quantity: `${formData.quantity} Tons`,
      expectedPrice: Number(formData.expectedPrice),
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400',
      highestOffer: 0,
      offersCount: 0
    };
    setMyListings([newListing, ...myListings]);
    setIsListModalOpen(false);
    setFormData({ name: '', type: 'Grains', quantity: '', expectedPrice: '', description: '' });
    addToast('Crop listed successfully! Dealers will be notified.');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-earth-brown font-poppins">My Crop Listings</h2>
        <Button onClick={() => setIsListModalOpen(true)} className="flex items-center gap-2"><Leaf className="w-4 h-4" /> List New Crop</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myListings.map(crop => (
          <Card key={crop.id} className="overflow-hidden border-none shadow-sm flex flex-col bg-white">
            <div className="h-40 w-full overflow-hidden relative">
              <img src={crop.image} alt={crop.name} className="w-full h-full object-cover" />
              <Badge className="absolute top-2 right-2 bg-white/90 text-earth-brown hover:bg-white">{crop.type}</Badge>
            </div>
            <CardContent className="p-4 flex-1">
              <h3 className="text-lg font-bold font-poppins text-earth-brown mb-2">{crop.name}</h3>
              <div className="space-y-2 text-sm text-gray-600 font-inter">
                <div className="flex justify-between items-center">
                   <span className="flex items-center gap-2"><Scale className="w-4 h-4 text-gray-400" /> Quantity:</span>
                   <span className="font-semibold">{crop.quantity}</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> Expected Price:</span>
                   <span className="font-semibold text-primary-green">${crop.expectedPrice}/ton</span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-lg">
                <p className="text-xs text-yellow-800 font-medium mb-1">Current Highest Offer</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg text-earth-brown">
                    {crop.highestOffer > 0 ? `$${crop.highestOffer}/ton` : 'No offers yet'}
                  </span>
                  <Badge variant={crop.offersCount > 0 ? 'primary' : 'default'} className="text-[10px]">
                    {crop.offersCount} Offers
                  </Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button variant="outline" className="w-full text-sm" disabled={crop.offersCount === 0}>
                Review Offers
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal isOpen={isListModalOpen} onClose={() => setIsListModalOpen(false)} title="List Crop for Sale">
        <form onSubmit={handleListCrop} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Crop Name</label>
            <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Premium Basmati Rice" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Category</label>
              <select 
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-green"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option>Grains</option>
                <option>Vegetables</option>
                <option>Fruits</option>
                <option>Pulses</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Quantity (Tons)</label>
              <Input type="number" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} placeholder="e.g. 50" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Expected Price ($/Ton)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input type="number" required value={formData.expectedPrice} onChange={e => setFormData({...formData, expectedPrice: e.target.value})} className="pl-9" placeholder="e.g. 400" />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => setIsListModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">List Crop</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function DealerCropView() {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const { addToast } = useNotification();
  const [offerPrice, setOfferPrice] = useState('');

  const handleMakeOffer = (crop) => {
    setSelectedCrop(crop);
    setOfferPrice(crop.expectedPrice);
    setIsOfferModalOpen(true);
  };

  const submitOffer = (e) => {
    e.preventDefault();
    addToast(`Offer of $${offerPrice}/ton sent to ${selectedCrop.farmer}!`);
    setIsOfferModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-earth-brown font-poppins">Recent Listings from Farmers</h2>
        <Input placeholder="Filter by crop type..." className="w-64" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {crops.map(crop => (
          <Card key={crop.id} className="overflow-hidden border-none shadow-sm flex flex-col bg-white group">
            <div className="h-48 w-full overflow-hidden relative">
              <img src={crop.image} alt={crop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <Badge className="absolute top-2 right-2 bg-white/90 text-earth-brown">{crop.type}</Badge>
              <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white backdrop-blur-sm">
                Listed by: <span className="font-semibold">{crop.farmer}</span>
              </div>
            </div>
            
            <CardContent className="p-4 flex-1">
              <h3 className="text-lg font-bold font-poppins text-earth-brown mb-3">{crop.name}</h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 font-inter mb-4">
                <div className="bg-gray-50 p-2 rounded text-center">
                   <p className="text-xs text-gray-400 mb-1">Total Quantity</p>
                   <p className="font-bold text-gray-800">{crop.quantity}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded text-center">
                   <p className="text-xs text-gray-400 mb-1">Expected Price</p>
                   <p className="font-bold text-primary-green">${crop.expectedPrice}/ton</p>
                </div>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2">{crop.description}</p>
            </CardContent>
            
            <CardFooter className="p-4 bg-gray-50/50 flex gap-2">
              <Button className="flex-1 flex items-center justify-center gap-2" onClick={() => handleMakeOffer(crop)}>
                <Handshake className="w-4 h-4" /> Make Offer
              </Button>
              <Button variant="outline" size="icon" className="text-primary-green">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal isOpen={isOfferModalOpen} onClose={() => setIsOfferModalOpen(false)} title="Make an Offer">
        {selectedCrop && (
          <form onSubmit={submitOffer} className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg flex items-center gap-4 border border-gray-100 mb-4">
              <img src={selectedCrop.image} alt={selectedCrop.name} className="w-16 h-16 rounded object-cover" />
              <div>
                <h4 className="font-bold text-earth-brown">{selectedCrop.name}</h4>
                <p className="text-sm text-gray-500">Farmer: {selectedCrop.farmer}</p>
                <p className="text-sm font-medium text-primary-green">Expected: ${selectedCrop.expectedPrice}/ton</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-earth-brown">Your Offer Price ($/Ton)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input type="number" required value={offerPrice} onChange={e => setOfferPrice(e.target.value)} className="pl-9 font-bold text-lg" />
              </div>
              <p className="text-xs text-gray-500 mt-1">Total offer value: <span className="font-bold text-gray-800">${(Number(offerPrice) * parseInt(selectedCrop.quantity)).toLocaleString()}</span></p>
            </div>
            
            <div>
               <label className="block text-sm font-medium mb-1 text-earth-brown">Message (Optional)</label>
               <textarea 
                  className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-green min-h-[80px]"
                  placeholder={`Hi ${selectedCrop.farmer.split(' ')[0]}, I can offer...`}
               />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button type="button" variant="ghost" onClick={() => setIsOfferModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Send Offer</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
