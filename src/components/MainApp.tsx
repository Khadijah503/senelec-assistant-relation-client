
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, FileText, History, User, Phone, Zap, AlertTriangle, MapPin, Plus, CreditCard, Wrench, Siren } from 'lucide-react';
import ChatBot from './ChatBot';
import ClaimsHistory from './ClaimsHistory';
import ClaimsSubmission from './ClaimsSubmission';

const MainApp = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'claims' | 'submit' | 'profile'>('home');
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  
  // Géolocalisation automatique
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Erreur géolocalisation:', error);
        }
      );
    }
  }, []);
  
  const quickActions = [
    { 
      icon: Zap, 
      title: 'Panne électrique', 
      description: 'Coupure de courant', 
      color: 'bg-gradient-to-br from-red-100 to-red-200 text-red-700 border-red-200', 
      iconColor: 'text-red-600',
      action: 'submit' 
    },
    { 
      icon: CreditCard, 
      title: 'Problème facturation', 
      description: 'Facture anormale', 
      color: 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700 border-blue-200', 
      iconColor: 'text-blue-600',
      action: 'submit' 
    },
    { 
      icon: Wrench, 
      title: 'Maintenance compteur', 
      description: 'Dysfonctionnement', 
      color: 'bg-gradient-to-br from-orange-100 to-orange-200 text-orange-700 border-orange-200', 
      iconColor: 'text-orange-600',
      action: 'submit' 
    },
    { 
      icon: Siren, 
      title: 'Urgence électrique', 
      description: 'Danger immédiat', 
      color: 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 border-purple-200', 
      iconColor: 'text-purple-600',
      action: 'submit' 
    },
  ];

  const recentClaims = [
    { id: 'SEN-2025-001', type: 'Panne électrique', status: 'En cours', date: '15/01/2025', priority: 'Urgente' },
    { id: 'SEN-2025-002', type: 'Facturation', status: 'Résolu', date: '10/01/2025', priority: 'Normale' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatBot userLocation={userLocation} />;
      case 'claims':
        return <ClaimsHistory />;
      case 'submit':
        return <ClaimsSubmission userLocation={userLocation} onSubmitSuccess={() => setActiveTab('claims')} />;
      case 'profile':
        return (
          <div className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <img src="/lovable-uploads/999a2cb0-209d-428f-a431-d33cce240e43.png" alt="Senelec" className="w-8 h-8" />
                  <span>Mon Profil</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Numéro client</span>
                  <span className="font-medium">77 123 45 67</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Compteur principal</span>
                  <span className="font-medium">CNT-789456</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Adresse</span>
                  <span className="font-medium">Dakar, Plateau</span>
                </div>
                {userLocation && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Position GPS</span>
                    <span className="font-medium text-xs">
                      <MapPin className="w-3 h-3 inline mr-1" />
                      {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Statut compte</span>
                  <Badge variant="outline" className="text-green-600">Actif</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return (
          <div className="p-4 space-y-6">
            {/* Header avec logo */}
            <div className="text-center py-6">
              <div className="flex items-center justify-center mb-4">
                <img src="/lovable-uploads/999a2cb0-209d-428f-a431-d33cce240e43.png" alt="Senelec" className="w-12 h-12 mr-3" />
                <h1 className="text-2xl font-bold text-gray-900">
                  Espace Client Senelec
                </h1>
              </div>
              <p className="text-gray-600">
                Bonjour ! Déposez une réclamation ou consultez l'assistant IA 👋
              </p>
              {userLocation && (
                <div className="flex items-center justify-center mt-3 p-2 bg-green-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-green-600 mr-1" />
                  <p className="text-sm text-green-700 font-medium">
                    Position détectée automatiquement
                  </p>
                </div>
              )}
            </div>

            {/* Actions rapides pour dépôt */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Plus className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Déposer une réclamation</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Card 
                    key={index} 
                    className={`cursor-pointer hover:shadow-lg transition-all duration-200 border-2 ${action.color} hover:scale-105 transform`}
                    onClick={() => setActiveTab(action.action as any)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-3 border-2 border-white`}>
                        <action.icon className={`w-7 h-7 ${action.iconColor}`} />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{action.title}</h3>
                      <p className="text-xs opacity-80">{action.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Assistant IA séparé */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <MessageCircle className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-semibold">Assistant Intelligent</h2>
              </div>
              <Card 
                className="cursor-pointer hover:shadow-md transition-all bg-gradient-to-r from-purple-50 to-orange-50 border-2 border-purple-200 hover:border-purple-300"
                onClick={() => setActiveTab('chat')}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-orange-500 flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">Chatbot IA Multilingue</h3>
                      <p className="text-sm text-gray-600">Français • Wolof • English • Reconnaissance vocale</p>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <Badge variant="outline" className="text-xs">🇫🇷 FR</Badge>
                      <Badge variant="outline" className="text-xs">🇸🇳 WOL</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Réclamations récentes */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center space-x-2">
                  <History className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-semibold">Réclamations récentes</h2>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab('claims')}>
                  Voir tout
                </Button>
              </div>
              <div className="space-y-2">
                {recentClaims.map((claim) => (
                  <Card key={claim.id} className="cursor-pointer hover:shadow-sm">
                    <CardContent className="p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-sm">{claim.id}</p>
                          <p className="text-xs text-gray-600">{claim.type}</p>
                          <p className="text-xs text-gray-500">{claim.date}</p>
                        </div>
                        <div className="flex flex-col space-y-1">
                          <Badge variant={claim.status === 'Résolu' ? 'default' : 'secondary'}>
                            {claim.status}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {claim.priority}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="pb-20">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-5 h-16">
          {[
            { key: 'home', icon: FileText, label: 'Accueil' },
            { key: 'submit', icon: Plus, label: 'Déposer' },
            { key: 'chat', icon: MessageCircle, label: 'Assistant' },
            { key: 'claims', icon: History, label: 'Suivi' },
            { key: 'profile', icon: User, label: 'Profil' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${
                activeTab === tab.key 
                  ? 'text-blue-600 bg-blue-50 scale-105' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainApp;
