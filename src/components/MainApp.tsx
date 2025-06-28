
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, FileText, History, User, Phone, Zap, AlertTriangle, MapPin, Plus } from 'lucide-react';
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
    { icon: Zap, title: 'Panne électrique', description: 'Signaler une coupure', color: 'bg-red-100 text-red-700', action: 'submit' },
    { icon: AlertTriangle, title: 'Problème compteur', description: 'Dysfonctionnement', color: 'bg-orange-100 text-orange-700', action: 'submit' },
    { icon: Phone, title: 'Facturation', description: 'Question sur facture', color: 'bg-blue-100 text-blue-700', action: 'chat' },
    { icon: FileText, title: 'Nouvelle connexion', description: 'Demande de branchement', color: 'bg-green-100 text-green-700', action: 'submit' },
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
                Bonjour ! Comment puis-je vous aider aujourd'hui ? 👋
              </p>
              {userLocation && (
                <p className="text-sm text-green-600 mt-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Position détectée automatiquement
                </p>
              )}
            </div>

            {/* Actions rapides */}
            <div>
              <h2 className="text-lg font-semibold mb-3">Actions rapides</h2>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Card 
                    key={index} 
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setActiveTab(action.action as any)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center mx-auto mb-2`}>
                        <action.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-medium text-sm mb-1">{action.title}</h3>
                      <p className="text-xs text-gray-500">{action.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Réclamations récentes */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">Réclamations récentes</h2>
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
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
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
              className={`flex flex-col items-center justify-center space-y-1 ${
                activeTab === tab.key 
                  ? 'text-blue-600 bg-blue-50' 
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
