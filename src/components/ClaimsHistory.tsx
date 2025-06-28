
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Clock, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface Claim {
  id: string;
  type: string;
  description: string;
  status: 'En attente' | 'En cours' | 'Résolu' | 'Fermé';
  priority: 'Faible' | 'Normale' | 'Élevée' | 'Urgente';
  createdDate: string;
  updatedDate: string;
  assignedTechnician?: string;
}

const ClaimsHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  const claims: Claim[] = [
    {
      id: 'SEN-2025-001',
      type: 'Panne électrique',
      description: 'Coupure de courant totale dans le quartier Plateau depuis 2h',
      status: 'En cours',
      priority: 'Urgente',
      createdDate: '15/01/2025 14:30',
      updatedDate: '15/01/2025 16:45',
      assignedTechnician: 'Mamadou Diallo'
    },
    {
      id: 'SEN-2025-002',
      type: 'Problème compteur',
      description: 'Compteur qui affiche des valeurs erronées',
      status: 'En attente',
      priority: 'Normale',
      createdDate: '14/01/2025 09:15',
      updatedDate: '14/01/2025 09:15',
    },
    {
      id: 'SEN-2024-156',
      type: 'Facturation',
      description: 'Montant de facture anormalement élevé pour le mois de décembre',
      status: 'Résolu',
      priority: 'Faible',
      createdDate: '10/01/2025 11:20',
      updatedDate: '12/01/2025 15:30',
      assignedTechnician: 'Aïssa Thiam'
    },
    {
      id: 'SEN-2024-143',
      type: 'Nouvelle connexion',
      description: 'Demande de branchement pour nouveau bâtiment',
      status: 'Fermé',
      priority: 'Normale',
      createdDate: '05/01/2025 08:45',
      updatedDate: '08/01/2025 16:00',
      assignedTechnician: 'Ousmane Seck'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En attente': return 'bg-yellow-100 text-yellow-800';
      case 'En cours': return 'bg-blue-100 text-blue-800';
      case 'Résolu': return 'bg-green-100 text-green-800';
      case 'Fermé': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgente': return 'bg-red-100 text-red-800';
      case 'Élevée': return 'bg-orange-100 text-orange-800';
      case 'Normale': return 'bg-blue-100 text-blue-800';
      case 'Faible': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'En attente': return <Clock className="w-4 h-4" />;
      case 'En cours': return <AlertCircle className="w-4 h-4" />;
      case 'Résolu': return <CheckCircle className="w-4 h-4" />;
      case 'Fermé': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredClaims = claims.filter(claim =>
    claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedClaim) {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => setSelectedClaim(null)}>
            ← Retour
          </Button>
          <h1 className="text-lg font-semibold">Détails de la réclamation</h1>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{selectedClaim.id}</CardTitle>
                <CardDescription>{selectedClaim.type}</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Badge className={getPriorityColor(selectedClaim.priority)}>
                  {selectedClaim.priority}
                </Badge>
                <Badge className={getStatusColor(selectedClaim.status)}>
                  {getStatusIcon(selectedClaim.status)}
                  {selectedClaim.status}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-gray-700">{selectedClaim.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm text-gray-600">Date de création</h4>
                <p className="text-sm">{selectedClaim.createdDate}</p>
              </div>
              <div>
                <h4 className="font-medium text-sm text-gray-600">Dernière mise à jour</h4>
                <p className="text-sm">{selectedClaim.updatedDate}</p>
              </div>
            </div>

            {selectedClaim.assignedTechnician && (
              <div>
                <h4 className="font-medium text-sm text-gray-600">Technicien assigné</h4>
                <p className="text-sm">{selectedClaim.assignedTechnician}</p>
              </div>
            )}

            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Historique</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-600">{selectedClaim.createdDate}</span>
                  <span>Réclamation créée</span>
                </div>
                {selectedClaim.assignedTechnician && (
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-600">{selectedClaim.updatedDate}</span>
                    <span>Assignée à {selectedClaim.assignedTechnician}</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Mes réclamations</h1>
        <Badge variant="outline">{filteredClaims.length} total</Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Rechercher par numéro, type ou description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Claims List */}
      <div className="space-y-3">
        {filteredClaims.map((claim) => (
          <Card key={claim.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium text-sm">{claim.id}</h3>
                  <p className="text-xs text-gray-600">{claim.type}</p>
                </div>
                <div className="flex space-x-1">
                  <Badge className={getPriorityColor(claim.priority)} variant="outline">
                    {claim.priority}
                  </Badge>
                  <Badge className={getStatusColor(claim.status)}>
                    {getStatusIcon(claim.status)}
                    {claim.status}
                  </Badge>
                </div>
              </div>
              
              <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                {claim.description}
              </p>
              
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  Créé le {claim.createdDate}
                </p>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => setSelectedClaim(claim)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Voir
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClaims.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">Aucune réclamation trouvée</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ClaimsHistory;
