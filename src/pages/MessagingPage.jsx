import React, { useState, useRef, useEffect } from 'react';
import { contacts, chatHistories } from '../data/messages';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Search, Send, Phone, Video, MoreVertical, ArrowLeft, MessageSquare } from 'lucide-react';

export function MessagingPage() {
  const { currentUser } = useAuth();
  const [activeContactId, setActiveContactId] = useState(contacts[0].id);
  const [messages, setMessages] = useState(chatHistories[activeContactId] || []);
  const [inputStr, setInputStr] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileList, setShowMobileList] = useState(true);
  
  const messagesEndRef = useRef(null);

  const activeContact = contacts.find(c => c.id === activeContactId);

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setMessages(chatHistories[activeContactId] || []);
    if (window.innerWidth < 1024) {
      setShowMobileList(false);
    }
  }, [activeContactId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputStr.trim()) return;

    const newMsg = {
      id: Date.now(),
      senderId: currentUser.id, // we assume currentUser.id exists
      text: inputStr,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMsg]);
    setInputStr('');
    
    // Update local chat history to persist during component lifecycle
    chatHistories[activeContactId] = [...messages, newMsg];
  };

  const selectContact = (id) => {
    setActiveContactId(id);
    if (window.innerWidth < 1024) {
      setShowMobileList(false);
    }
  };

  return (
    <div className="flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[calc(100vh-8rem)]">
      
      {/* Contacts Sidebar */}
      <div className={`w-full lg:w-80 border-r border-gray-200 flex flex-col bg-gray-50/50 ${!showMobileList ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="text-xl font-bold font-poppins text-earth-brown mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search contacts..." 
              className="pl-9 bg-gray-50 border-gray-200 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredContacts.map(contact => (
             <div 
               key={contact.id}
               onClick={() => selectContact(contact.id)}
               className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-gray-100 last:border-0
                 ${activeContactId === contact.id ? 'bg-green-50' : 'hover:bg-gray-100'}`}
             >
               <div className="relative shrink-0">
                 <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" />
                 {contact.online && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-green-500" />}
               </div>
               <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-semibold text-earth-brown truncate">{contact.name}</h4>
                    <span className="text-xs text-gray-400 shrink-0 ml-2">{contact.lastSeen}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <p className="text-gray-500 truncate pr-2">{contact.lastMessage}</p>
                    {contact.unread > 0 && (
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary-green text-[10px] font-bold text-white shrink-0">
                        {contact.unread}
                      </span>
                    )}
                  </div>
               </div>
             </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col bg-[#F5F7F5] ${showMobileList ? 'hidden lg:flex' : 'flex'}`}>
        {activeContact ? (
          <>
            {/* Chat Header */}
            <div className="h-16 shrink-0 border-b border-gray-200 bg-white flex items-center justify-between px-4 sm:px-6 shadow-sm z-10">
              <div className="flex items-center gap-4">
                <button className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-earth-brown" onClick={() => setShowMobileList(true)}>
                   <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="relative shrink-0">
                  <img src={activeContact.avatar} alt={activeContact.name} className="w-10 h-10 rounded-full object-cover" />
                  {activeContact.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white bg-green-500" />}
                </div>
                <div>
                  <h3 className="font-bold text-earth-brown leading-tight">{activeContact.name}</h3>
                  <p className="text-xs text-primary-green font-medium">{activeContact.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Button variant="ghost" size="icon" className="text-gray-500"><Phone className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="text-gray-500"><Video className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="text-gray-500"><MoreVertical className="w-5 h-5" /></Button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex flex-col gap-1 max-w-[75%] sm:max-w-[60%] ${isMe ? 'items-end' : 'items-start'}`}>
                      <div 
                        className={`px-4 py-2.5 rounded-2xl text-[15px] font-inter shadow-sm
                          ${isMe 
                            ? 'bg-earth-brown text-white rounded-tr-sm' 
                            : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'
                          }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-gray-400 px-1">{msg.timestamp}</span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="shrink-0 p-4 bg-white border-t border-gray-200">
              <form onSubmit={handleSend} className="flex items-center gap-3">
                <Input 
                  placeholder={`Message ${activeContact.name.split(' ')[0]}...`}
                  className="flex-1 bg-gray-50 border-transparent focus:bg-white transition-colors"
                  value={inputStr}
                  onChange={(e) => setInputStr(e.target.value)}
                />
                <Button type="submit" size="icon" disabled={!inputStr.trim()} className="rounded-full shrink-0 h-10 w-10">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 lg:flex hidden">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-poppins font-bold text-gray-900 mb-2">Your Messages</h3>
            <p className="text-gray-500 max-w-sm">Select a contact from the sidebar to view your conversation or start a new one.</p>
          </div>
        )}
      </div>

    </div>
  );
}
