
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Camera, MapPin, Zap, AlertTriangle, Phone, FileText, Upload } from 'lucide-react';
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
    { id: 'panne', icon: Zap, title: 'Panne électrique', color: 'bg-red-100 text-red-700', priority: 'Urgente' },
    { id: 'compteur', icon: AlertTriangle, title: 'Problème compteur', color: 'bg-orange-100 text-orange-700', priority: 'Élevée' },
    { id: 'facturation', icon: Phone, title: 'Facturation', color: 'bg-blue-100 text-blue-700', priority: 'Normale' },
    { id: 'branchement', icon: FileText, title: 'Nouvelle connexion', color: 'bg-green-100 text-green-700', priority: 'Normale' },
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

      {/* Type de réclamation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Type de problème *</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {claimTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => handleTypeSelect(type)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.type === type.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-full ${type.color} flex items-center justify-center mx-auto mb-2`}>
                  <type.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium">{type.title}</p>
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
            <div className="flex items-center space-x-2 text-sm text-green-600">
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
