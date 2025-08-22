import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MessageCircle, X, Send, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatBot: React.FC = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const responses = {
    fr: {
      greeting: "Bonjour ! Je suis Espoir, l'assistant virtuel du Bon Samaritain CI ! 😊 Comment puis-je t'aider aujourd'hui ?",
      default: "Je ne suis pas sûr de comprendre. Peux-tu me poser une question sur notre ONG, nos actions ou comment faire un don ? 🤔",
      donation: "Tu peux faire un don via Moov Money, MTN Mobile Money, Orange Money, Wave ou par carte bancaire ! Chaque don aide un enfant à aller à l'école ! 💝",
      mission: "Notre mission est d'aider les enfants défavorisés et les mères veuves en Côte d'Ivoire ! Nous offrons l'alphabétisation, la scolarisation et le soutien aux familles ! 📚❤️",
      location: "Nous sommes basés à Daoukro, dans la région des Lacs en Côte d'Ivoire ! Tu peux nous appeler au 0747638320 ! 📍",
      volunteer: "C'est fantastique que tu veuilles aider ! Contacte-nous au adouakouataijonas01@gmail.com pour devenir bénévole ! 🙌",
      contact: "Tu peux nous joindre au 0747638320 ou par email à adouakouataijonas01@gmail.com ! Nous sommes disponibles 24h/24 ! 📞",
      help: "Je peux t'aider avec des questions sur nos actions, comment faire un don, devenir bénévole, ou nous contacter ! Que veux-tu savoir ? 🌟"
    },
    en: {
      greeting: "Hello! I'm Hope, the virtual assistant of Le Bon Samaritain CI! 😊 How can I help you today?",
      default: "I'm not sure I understand. Can you ask me about our NGO, our actions, or how to donate? 🤔",
      donation: "You can donate via Moov Money, MTN Mobile Money, Orange Money, Wave, or by credit card! Every donation helps a child go to school! 💝",
      mission: "Our mission is to help disadvantaged children and widowed mothers in Côte d'Ivoire! We provide literacy, schooling, and family support! 📚❤️",
      location: "We're based in Daoukro, in the Lakes region of Côte d'Ivoire! You can call us at 0747638320! 📍",
      volunteer: "It's fantastic that you want to help! Contact us at adouakouataijonas01@gmail.com to become a volunteer! 🙌",
      contact: "You can reach us at 0747638320 or by email at adouakouataijonas01@gmail.com! We're available 24/7! 📞",
      help: "I can help you with questions about our actions, how to donate, become a volunteer, or contact us! What would you like to know? 🌟"
    }
  };

  const getResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    const currentResponses = responses[language];

    if (lowerMessage.includes('don') || lowerMessage.includes('donation') || 
        lowerMessage.includes('pay') || lowerMessage.includes('money')) {
      return currentResponses.donation;
    }
    
    if (lowerMessage.includes('mission') || lowerMessage.includes('objectif') || 
        lowerMessage.includes('but') || lowerMessage.includes('goal')) {
      return currentResponses.mission;
    }
    
    if (lowerMessage.includes('où') || lowerMessage.includes('location') || 
        lowerMessage.includes('address') || lowerMessage.includes('adresse')) {
      return currentResponses.location;
    }
    
    if (lowerMessage.includes('bénévole') || lowerMessage.includes('volunteer') || 
        lowerMessage.includes('aide') || lowerMessage.includes('help')) {
      return currentResponses.volunteer;
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone') || 
        lowerMessage.includes('phone') || lowerMessage.includes('email')) {
      return currentResponses.contact;
    }
    
    if (lowerMessage.includes('bonjour') || lowerMessage.includes('hello') || 
        lowerMessage.includes('salut') || lowerMessage.includes('hi')) {
      return currentResponses.greeting;
    }
    
    if (lowerMessage.includes('aide') || lowerMessage.includes('help')) {
      return currentResponses.help;
    }
    
    return currentResponses.default;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputValue),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const initializeChat = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        text: responses[language].greeting,
        isUser: false,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={initializeChat}
            className="relative h-16 w-16 rounded-full bg-gradient-warm shadow-warm hover:shadow-hope transition-all duration-300 animate-pulse-gentle group"
          >
            <div className="absolute -top-2 -right-2 h-6 w-6 bg-hope rounded-full flex items-center justify-center animate-float">
              <Heart className="h-3 w-3 text-white" />
            </div>
            <MessageCircle className="h-8 w-8 text-white group-hover:scale-110 transition-transform" />
          </Button>
          
          {/* Child Avatar */}
          <div className="absolute -top-8 -left-8 h-12 w-12 bg-gradient-hope rounded-full border-4 border-white shadow-gentle flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
            <span className="text-2xl">👶</span>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-white/95 backdrop-blur-xl rounded-3xl shadow-hope border border-white/20 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-hope p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center animate-float">
                <span className="text-xl">👶</span>
              </div>
              <div>
                <h3 className="font-bold text-white">
                  {language === 'fr' ? 'Espoir' : 'Hope'}
                </h3>
                <p className="text-xs text-white/80">
                  {language === 'fr' ? 'Assistant virtuel' : 'Virtual Assistant'}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.isUser
                        ? 'bg-gradient-hope text-white rounded-br-sm'
                        : 'bg-white/80 text-gray-800 rounded-bl-sm shadow-gentle'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/80 rounded-2xl rounded-bl-sm p-3 shadow-gentle">
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 bg-hope rounded-full animate-bounce"></div>
                      <div className="h-2 w-2 bg-hope rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="h-2 w-2 bg-hope rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={language === 'fr' ? 'Tape ton message...' : 'Type your message...'}
                className="flex-1 rounded-full border-gray-200 focus:border-hope"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="rounded-full h-10 w-10 p-0 bg-gradient-hope hover:shadow-hope transition-all"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;