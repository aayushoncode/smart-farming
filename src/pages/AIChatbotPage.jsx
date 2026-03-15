import React, { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Send, Bot, Check, User, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MOCK_RESPONSES = {
  "yellow": "Yellow leaves on tomato plants often indicate nitrogen deficiency or overwatering. Check the soil moisture first; if it's soggy, let it dry. If it's fine, consider a nitrogen-rich fertilizer.",
  "fertilizer": "For wheat, a balanced NPK fertilizer with higher nitrogen (like 20-10-10) is usually best during the vegetative stage. Always perform a soil test first to be sure.",
  "watering": "Watering schedules depend heavily on soil type and weather. Generally, deep watering once or twice a week is better than frequent shallow watering for most crops.",
  "disease": "Crop disease prevention relies on crop rotation, using disease-resistant varieties, and ensuring good air circulation by proper spacing. If you spot signs, remove the infected plants immediately.",
  "default": "That's an excellent question. While I'm a mock AI for this demonstration, in a real scenario I would analyze agricultural databases to give you the most accurate answer!"
};

const SUGGESTIONS = [
  "Why are my tomato leaves yellow?",
  "Best fertilizer for wheat?",
  "What is the ideal watering schedule for corn?",
  "How to prevent crop disease?"
];

export function AIChatbotPage() {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: `Hello ${currentUser?.name}! I'm your Agri AI Assistant. How can I help your farm today?` }
  ]);
  const [inputStr, setInputStr] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const userText = text || inputStr;
    if (!userText.trim()) return;

    // Add user message
    const newUserMsg = { id: Date.now(), sender: 'user', text: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setInputStr('');
    setIsTyping(true);

    // Find response based on keywords
    const lowerText = userText.toLowerCase();
    let reply = MOCK_RESPONSES.default;
    
    if (lowerText.includes('yellow')) reply = MOCK_RESPONSES.yellow;
    else if (lowerText.includes('fertilizer') || lowerText.includes('wheat')) reply = MOCK_RESPONSES.fertilizer;
    else if (lowerText.includes('water') || lowerText.includes('schedule')) reply = MOCK_RESPONSES.watering;
    else if (lowerText.includes('disease') || lowerText.includes('prevent')) reply = MOCK_RESPONSES.disease;

    // Simulate network delay
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-bold font-poppins text-earth-brown flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent-yellow" />
          AI Agricultural Assistant
        </h1>
        <p className="text-gray-500 text-sm">Get instant advice on farming practices, crop health, and more.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-gray-200">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[80%] gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${msg.sender === 'user' ? 'bg-earth-brown text-white' : 'bg-primary-green text-white'}`}>
                  {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`rounded-xl px-4 py-2 shadow-sm font-inter text-sm
                  ${msg.sender === 'user' 
                    ? 'bg-earth-brown text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
               <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-green text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-xl rounded-tl-none bg-white border border-gray-100 px-4 py-3 shadow-sm flex gap-1 items-center">
                  <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <CardFooter className="flex-col border-t bg-white p-4 gap-3">
          {/* Suggestions */}
          <div className="flex w-full overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {SUGGESTIONS.map(suggestion => (
              <button
                key={suggestion}
                onClick={() => handleSend(suggestion)}
                className="whitespace-nowrap rounded-full border border-primary-green/30 bg-primary-green/5 px-3 py-1.5 text-xs font-medium text-primary-green hover:bg-primary-green hover:text-white transition-colors flex-shrink-0"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form 
            className="flex w-full items-center gap-2"
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <Input 
              placeholder="Type your agricultural question here..." 
              value={inputStr}
              onChange={(e) => setInputStr(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!inputStr.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
