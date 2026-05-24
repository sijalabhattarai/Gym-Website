
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface Suggestion {
  label: string;
  text: string;
}

const CustomChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI fitness assistant. How can I help you today?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions: Suggestion[] = [
    { label: "Membership", text: "What membership plans do you offer?" },
    { label: "Classes", text: "What fitness classes are available?" },
    { label: "Login Help", text: "How do I login to my account?" },
    { label: "Facilities", text: "What facilities do you have?" },
    { label: "Hours", text: "What are your operating hours?" }
  ];

  const genAI = new GoogleGenerativeAI('AIzaSyCKJkxW-kaPcQK5xlmmKN6-8dTuFvQUi80');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setInputMessage(suggestion.text);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
      
      const prompt = `You are a helpful AI assistant for FitZone gym. Provide SHORT, CONCISE answers (2-3 sentences max) about fitness, workouts, nutrition, or gym-related topics. Be direct and helpful.

FitZone Information:

MEMBERSHIP PLANS:
- Basic Plan: $2,000/month - Gym access, basic equipment, 6AM-10PM hours
- Standard Plan: $3,500/month - Gym + group classes + 2 guest passes + 1 personal training session
- Premium Plan: $4,500/month - All access + sauna + 4 PT sessions + 24/7 access + free protein shake
- Family Plan: $5,600/month - 2+ family members + all premium benefits + kids zone + pool access

CLASSES & SCHEDULE:
- Yoga: Monday/Wednesday/Friday at 7AM & 6PM
- Zumba: Tuesday/Thursday at 6:30PM
- HIIT: Monday/Wednesday/Friday at 6AM
- Strength Training: Daily at 8AM & 5PM
- All classes included with Standard+ memberships

FACILITIES:
- Modern gym equipment & weight room
- Swimming pool (Family/Premium plans)
- Sauna (Premium/Family plans)
- Kids zone (Family plan)
- Locker rooms with showers
- Protein bar & supplement shop
- 15 certified personal trainers available

OPERATING HOURS:
- Basic Plan: 6AM - 10PM daily
- Standard Plan: 5AM - 11PM daily
- Premium/Family Plans: 24/7 access

LOGIN/ACCOUNT HELP:
- Visit the website and click "Login" button
- Use email and password to sign in
- New members can click "Sign Up" to create account
- For password reset, click "Forgot Password" on login page
- Contact support for account issues

GETTING STARTED:
- Visit our website to view membership options
- Sign up online or visit our location
- Choose the plan that fits your needs
- Complete registration and payment
- Receive access card and orientation

User question: ${inputMessage}`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const botResponse = response.text();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-orange-500 hover:bg-orange-600 shadow-lg z-50 transition-all duration-300 hover:scale-110"
        size="icon"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>

      {/* Chat Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md w-full h-[85vh] p-0 overflow-hidden flex flex-col [&>button]:hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>AI Fitness Assistant</DialogTitle>
          </DialogHeader>
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-orange-500 text-white">
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6" />
              <div>
                <h3 className="font-semibold">AI Fitness Assistant</h3>
                <p className="text-xs opacity-90">FitZone Support</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.isBot ? 'justify-start' : 'justify-end'
                }`}
              >
                {message.isBot && (
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-orange-500 text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.isBot ? 'text-gray-500' : 'text-white/70'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
                {!message.isBot && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-gray-50">
            {/* Suggestions */}
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1.5 text-xs bg-orange-500 text-white border-2 border-orange-600 rounded-full hover:bg-orange-600 hover:border-orange-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about fitness, workouts, or nutrition..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                size="icon"
                className={`${
                  !inputMessage.trim() 
                    ? 'bg-gray-400 hover:bg-gray-400' 
                    : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                <Send className="h-4 w-4 text-white" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CustomChat;
