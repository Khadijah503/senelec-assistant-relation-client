
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Camera, MapPin, Zap, CreditCard, Wrench, Siren, FileText, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ClaimsSubmissionProps {
  userLocation: {lat: number, lng: number} | null;
  onSubmitSuccess: () => void;
}

const ClaimsSubmission = ({ userLocation, onSubmitSuccess }: ClaimsSubmissionProps) => {
  const [formData, setFormData] = useState({
    type: '',
    priority: 'Normale',
    description: '',
    address: '',
    meterNumber: 'CNT-789456',
    phoneNumber: '77 123 45 67',
    photos: [] as File[]
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const claimTypes = [
    { 
      id: 'panne', 
      icon: Zap, 
      title: 'Panne électrique', 
      description: 'Coupure de courant',
      color: 'bg-gradient-to-br from-red-100 to-red-200 text-red-700 border-red-200', 
      iconColor: 'text-red-600',
      priority: 'Urgente' 
    },
    { 
      id: 'facturation', 
      icon: CreditCard, 
      title: 'Problème facturation', 
      description: 'Facture anormale',
      color: 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700 border-blue-200', 
      iconColor: 'text-blue-600',
      priority: 'Normale' 
    },
    { 
      id: 'compteur', 
      icon: Wrench, 
      title: 'Maintenance compteur', 
      description: 'Dysfonctionnement',
      color: 'bg-gradient-to-br from-orange-100 to-orange-200 text-orange-700 border-orange-200', 
      iconColor: 'text-orange-600',
      priority: 'Élevée' 
    },
    { 
      id: 'urgence', 
      icon: Siren, 
      title: 'Urgence électrique', 
      description: 'Danger immédiat',
      color: 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 border-purple-200', 
      iconColor: 'text-purple-600',
      priority: 'Urgente' 
    },
  ];

  const handleTypeSelect = (type: any) => {
    setFormData(prev => ({ 
      ...prev, 
      type: type.id,
      priority: type.priority
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...files] }));
  };

  const handleSubmit = async () => {
    if (!formData.type || !formData.description) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    // Simulation d'envoi de réclamation
    setTimeout(() => {
      const claimId = `SEN-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
      
      toast({
        title: "Réclamation enregistrée",
        description: `Votre réclamation ${claimId} a été créée avec succès`,
      });
      
      setLoading(false);
      onSubmitSuccess();
    }, 2000);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <img src="/lovable-uploads/999a2cb0-209d-428f-a431-d33cce240e43.png" alt="Senelec" className="w-8 h-8 mr-2" />
          <h1 className="text-xl font-bold">Nouvelle Réclamation</h1>
        </div>
        <p className="text-gray-600 text-sm">Décrivez votre problème, nous vous aiderons rapidement</p>
      </div>

      {/* Type de réclamation avec icônes expressives */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Type de problème *</CardTitle>
          <CardDescription>Choisissez le type qui correspond à votre situation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4">
            {claimTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => handleTypeSelect(type)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  formData.type === type.id 
                    ? `border-blue-500 bg-blue-50 shadow-md scale-105` 
                    : `border-gray-200 hover:border-gray-300 hover:shadow-sm ${type.color}`
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border-2 border-white`}>
                    <type.icon className={`w-6 h-6 ${type.iconColor}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-sm">{type.title}</h3>
                    <p className="text-xs opacity-75">{type.description}</p>
                  </div>
                  {formData.type === type.id && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Description du problème *</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Décrivez précisément votre problème..."
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="min-h-[100px]"
          />
          
          {formData.type && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Priorité:</span>
              <Badge variant={formData.priority === 'Urgente' ? 'destructive' : 'default'}>
                {formData.priority}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Informations automatiques */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Informations client</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label>Numéro de téléphone</Label>
            <Input value={formData.phoneNumber} disabled className="bg-gray-50" />
          </div>
          
          <div className="space-y-2">
            <Label>Numéro compteur</Label>
            <Input 
              value={formData.meterNumber} 
              onChange={(e) => setFormData(prev => ({ ...prev, meterNumber: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Adresse</Label>
            <Input 
              placeholder="Précisez votre adresse exacte..."
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
            />
          </div>

          {userLocation && (
            <div className="flex items-center space-x-2 text-sm text-green-600 bg-green-50 p-2 rounded-lg">
              <MapPin className="w-4 h-4" />
              <span>Position GPS détectée: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Photos (optionnel)</CardTitle>
          <CardDescription>Ajoutez des photos pour nous aider à mieux comprendre le problème</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={() => document.getElementById('photo-upload')?.click()}
              className="w-full"
            >
              <Camera className="w-4 h-4 mr-2" />
              Prendre/Ajouter des photos
            </Button>
            
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            
            {formData.photos.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.photos.map((photo, index) => (
                  <Badge key={index} variant="outline" className="flex items-center space-x-1">
                    <Upload className="w-3 h-3" />
                    <span>{photo.name}</span>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Button 
        onClick={handleSubmit}
        disabled={loading || !formData.type || !formData.description}
        className="w-full bg-blue-600 hover:bg-blue-700 py-3"
      >
        {loading ? 'Envoi en cours...' : 'Envoyer ma réclamation'}
      </Button>
    </div>
  );
};

export default ClaimsSubmission;
