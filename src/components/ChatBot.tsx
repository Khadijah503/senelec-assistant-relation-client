
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, Mic, MicOff, Bot, User, Volume2, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  language?: 'fr' | 'wol' | 'en';
}

interface ChatBotProps {
  userLocation: {lat: number, lng: number} | null;
}

const ChatBot = ({ userLocation }: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour ! Je suis votre assistant Senelec. Comment puis-je vous aider aujourd\'hui ? / Asalamu alaikum! Man ngi am assistant bi Senelec. Nanga def rek?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'wol' | 'en'>('fr');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulation de réponse IA
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText, currentLanguage);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const generateBotResponse = (userInput: string, lang: 'fr' | 'wol' | 'en'): string => {
    const input = userInput.toLowerCase();
    
    const responses = {
      fr: {
        panne: 'Je comprends que vous avez une panne électrique. Puis-je avoir votre numéro de compteur et votre localisation exacte ? Je vais créer un ticket prioritaire.',
        facture: 'Pour les questions de facturation, je peux vous aider à comprendre votre facture ou signaler une anomalie. Quel est le problème spécifique ?',
        compteur: 'Problème de compteur détecté. Pouvez-vous décrire le dysfonctionnement ? Je vais programmer une visite technique.',
        location: userLocation ? `Je vois que vous êtes localisé à ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}. Cela m'aide à mieux vous orienter vers l'équipe technique de votre secteur.` : 'Pour une assistance optimale, activez votre géolocalisation.',
        default: 'Je suis là pour vous aider avec vos questions sur l\'électricité, la facturation ou les pannes. Pour déposer une réclamation formelle, utilisez l\'onglet "Déposer". Pouvez-vous me donner plus de détails ?',
      },
      wol: {
        panne: 'Deggoon naa ne am nga problème ak courant bi. Balé muma numéro compteur bi ak sa adresse ? Dinaa def ticket bu baax.',
        facture: 'Ngir facture bi, mën naa ko wax ci problème bi. Lan la ñu wax ci facture bi ?',
        compteur: 'Problème compteur bi degoon naa ko. Wax maa lan la am ? Dinaa woyy technicien.',
        location: userLocation ? `Gis naa ne fi nga nekk: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}. Loolu dafa ma dim ngir woyyal la équipe technique bu am ci sa zone.` : 'Ngir jëfandikoo bu baax, dugg sa géolocalisation.',
        default: 'Mën naa la dim ak questions yu bari ak courant, facture wala panne. Ngir déposer réclamation bu bees, jëfandikoo onglet "Déposer". Wax maa lu gën ci sa problème bi.',
      },
      en: {
        panne: 'I understand you have a power outage. Can I have your meter number and exact location? I will create a priority ticket.',
        facture: 'For billing questions, I can help you understand your bill or report an issue. What is the specific problem?',
        compteur: 'Meter problem detected. Can you describe the malfunction? I will schedule a technical visit.',
        location: userLocation ? `I can see you're located at ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}. This helps me direct you to the right technical team for your area.` : 'For optimal assistance, please enable your geolocation.',
        default: 'I\'m here to help with your electricity, billing or outage questions. To file a formal complaint, use the "Submit" tab. Can you give me more details?',
      }
    };

    if (input.includes('panne') || input.includes('courant') || input.includes('electricity')) {
      return responses[lang].panne;
    } else if (input.includes('facture') || input.includes('bill') || input.includes('facturation')) {
      return responses[lang].facture;
    } else if (input.includes('compteur') || input.includes('meter')) {
      return responses[lang].compteur;
    } else if (input.includes('position') || input.includes('location') || input.includes('où')) {
      return responses[lang].location;
    } else {
      return responses[lang].default;
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      toast({
        title: "Enregistrement arrêté",
        description: "Traitement de votre message vocal...",
      });
      // Simulation de reconnaissance vocale
      setTimeout(() => {
        setInputText("J'ai une panne de courant dans ma maison");
      }, 1500);
    } else {
      setIsRecording(true);
      toast({
        title: "Enregistrement en cours",
        description: "Parlez maintenant...",
      });
    }
  };

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLanguage === 'fr' ? 'fr-FR' : currentLanguage === 'en' ? 'en-US' : 'fr-FR';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img src="/lovable-uploads/999a2cb0-209d-428f-a431-d33cce240e43.png" alt="Senelec" className="w-8 h-8" />
          <div>
            <h1 className="font-semibold">Assistant Senelec IA</h1>
            <div className="flex items-center space-x-2">
              <p className="text-xs text-green-600">En ligne</p>
              {userLocation && (
                <div className="flex items-center text-xs text-blue-600">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>GPS activé</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-1">
          {(['fr', 'wol', 'en'] as const).map((lang) => (
            <Badge
              key={lang}
              variant={currentLanguage === lang ? 'default' : 'outline'}
              className="cursor-pointer text-xs"
              onClick={() => setCurrentLanguage(lang)}
            >
              {lang.toUpperCase()}
            </Badge>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' ? 'bg-blue-600' : 'bg-gradient-to-r from-purple-600 to-orange-500'
              }`}>
                {message.sender === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              
              <Card className={`${message.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white'}`}>
                <CardContent className="p-3">
                  <p className="text-sm">{message.text}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className={`text-xs ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    {message.sender === 'bot' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => speakMessage(message.text)}
                        className="p-1 h-6 w-6"
                      >
                        <Volume2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <div className="flex space-x-2 items-end">
          <div className="flex-1">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Tapez votre message..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="resize-none"
            />
          </div>
          
          <Button
            size="icon"
            variant={isRecording ? "destructive" : "outline"}
            onClick={toggleRecording}
          >
            {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
          
          <Button size="icon" onClick={handleSendMessage} disabled={!inputText.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
