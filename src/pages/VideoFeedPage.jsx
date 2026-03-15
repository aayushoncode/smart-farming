import React, { useState } from 'react';
import { videos } from '../data/videos';
import { Heart, MessageSquare, Share2, Plus, PlayCircle, MoreVertical } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

export function VideoFeedPage() {
  const [feed, setFeed] = useState(videos);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const { addToast } = useNotification();
  const { currentUser } = useAuth();
  
  const [uploadData, setUploadData] = useState({ title: '', description: '' });

  const handleLike = (id) => {
    setFeed(prev => prev.map(v => 
      v.id === id ? { ...v, likes: v.likes + 1 } : v
    ));
  };

  const handleUpload = (e) => {
    e.preventDefault();
    const newVideo = {
      id: Date.now(),
      ...uploadData,
      views: '0',
      likes: 0,
      comments: 0,
      farmerId: currentUser.id,
      username: `@${currentUser.name.replace(' ', '').toLowerCase()}`,
      avatar: currentUser.avatar,
      thumbnail: 'https://images.unsplash.com/photo-1596489366620-e2ff067ab2ea?auto=format&fit=crop&q=80&w=400' // mock thumb
    };
    
    setFeed([newVideo, ...feed]);
    setIsUploadOpen(false);
    setUploadData({ title: '', description: '' });
    addToast('Video uploaded successfully!');
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 pb-20">
      <div className="flex items-center justify-between sticky top-16 bg-light-bg z-10 py-4 shadow-sm px-2 rounded-xl mb-4">
        <h1 className="text-2xl font-bold font-poppins text-earth-brown">Farmer Feed</h1>
        <Button size="sm" onClick={() => setIsUploadOpen(true)} className="rounded-full px-4 font-bold flex gap-2">
          <Plus className="w-4 h-4" /> Upload
        </Button>
      </div>

      <div className="flex flex-col gap-8">
        {feed.map(video => (
          <div key={video.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 relative">
            {/* Video Thumbnail Area (Mocking a video player) */}
            <div className="relative aspect-[4/5] bg-gray-900 flex items-center justify-center group cursor-pointer overflow-hidden">
              <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <PlayCircle className="w-16 h-16 text-white/70 absolute z-10 group-hover:text-white transition-colors" />

              {/* Video Info Overlay */}
              <div className="absolute bottom-4 left-4 right-16 text-white z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-sm shadow-sm">{video.username}</span>
                  <Button variant="outline" size="sm" className="h-6 py-0 px-2 text-[10px] bg-white text-earth-brown border-none hover:bg-gray-200">
                    Follow
                  </Button>
                </div>
                <h3 className="font-bold font-poppins mb-1 leading-tight">{video.title}</h3>
                <p className="text-sm font-inter text-gray-200 line-clamp-2">{video.description}</p>
              </div>
            </div>

            {/* Engagement Action Bar */}
            <div className="absolute bottom-4 right-4 flex flex-col items-center gap-4 z-10">
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={() => handleLike(video.id)} 
                  className="rounded-full bg-black/40 p-3 hover:bg-black/60 transition-colors cursor-pointer text-white hover:text-red-500"
                >
                  <Heart className="w-6 h-6" />
                </button>
                <span className="text-xs text-white font-semibold drop-shadow-md">{video.likes}</span>
              </div>
              
              <div className="flex flex-col items-center gap-1">
                <button className="rounded-full bg-black/40 p-3 hover:bg-black/60 transition-colors cursor-pointer text-white">
                  <MessageSquare className="w-6 h-6" />
                </button>
                <span className="text-xs text-white font-semibold drop-shadow-md">{video.comments}</span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <button className="rounded-full bg-black/40 p-3 hover:bg-black/60 transition-colors cursor-pointer text-white">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Header info just to show avatar outside if needed - optional based on design preference */}
            <div className="p-3 flex items-center justify-between border-t border-gray-100 bg-white">
               <div className="flex items-center gap-3">
                 <img src={video.avatar} alt={video.username} className="w-8 h-8 rounded-full border border-gray-200" />
                 <div>
                   <p className="text-xs font-semibold text-earth-brown">{video.username}</p>
                   <p className="text-[10px] text-gray-500">{video.views} views</p>
                 </div>
               </div>
               <button className="text-gray-400 hover:text-earth-brown p-1">
                 <MoreVertical className="w-5 h-5" />
               </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Upload Reel">
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <PlayCircle className="w-10 h-10 text-gray-400 mb-2" />
            <p className="text-sm text-gray-500 font-medium">Click to select video file</p>
            <p className="text-xs text-gray-400">MP4, WebM (Max 50MB)</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Title</label>
            <Input required value={uploadData.title} onChange={e => setUploadData({...uploadData, title: e.target.value})} placeholder="Give your reel a catchy title" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-earth-brown">Description</label>
             <textarea 
                className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-green min-h-[100px] resize-none"
                required
                value={uploadData.description}
                onChange={e => setUploadData({...uploadData, description: e.target.value})}
                placeholder="Write a caption... (use #tags)"
             />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Share Reel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
