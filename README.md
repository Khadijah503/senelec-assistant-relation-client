# Senelec : assistant IA pour la relation client

**1er Prix du Hackathon Senelec 2025**, parmi 7 équipes finalistes.

Maquette interactive présentée au hackathon de Senelec, le fournisseur d'électricité du Sénégal. Il montre le parcours d'un client qui signale une panne, de la connexion jusqu'au suivi de sa réclamation, avec un assistant qui comprend le texte et la voix.

## Fonctionnalités

- **Connexion par téléphone** avec un code à 6 chiffres reçu par SMS (OTP).
- **Assistant conversationnel** en français, wolof et anglais : le client décrit son problème à l'écrit ou à la voix (« J'ai une panne de courant dans ma maison ») et l'assistant répond aussi à voix haute. Dans cette maquette, les réponses sont simulées pour la démonstration.
- **Déclaration de réclamation** : type de problème, description, numéro de compteur, adresse et photos.
- **Suivi des réclamations** : historique, recherche, statut, technicien assigné, dates de création et de mise à jour.

Après le hackathon, le projet a continué en **contrat d'incubation** chez Senelec (novembre 2025 à août 2026) : agent IA qui lit les commentaires Facebook (lieu, sentiment, nom) et y répond, chatbot qui crée un ticket affecté à un agent de terrain, application mobile et dashboard d'analyse des retours clients (NLP) corrélés aux KPI. Ce code-là appartient à Senelec et n'est pas publié ici.

## Lancer en local

```bash
npm install
npm run dev
```

**Stack** : React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Web Speech API.

Réalisé par Khadidiatou Diome et son équipe lors du hackathon.
