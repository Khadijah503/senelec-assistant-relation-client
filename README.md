# Senelec : assistant IA pour la relation client

**1er Prix du Hackathon Senelec 2025**, parmi 7 équipes finalistes.

Maquette interactive présentée au hackathon de Senelec, le fournisseur d'électricité du Sénégal. Il montre le parcours d'un client qui signale une panne, de la connexion jusqu'au suivi de sa réclamation, avec un assistant qui comprend le texte et la voix.

## Aperçu

![Maquette mobile présentée au hackathon : connexion, assistant et suivi des réclamations.](docs/captures/cover.jpg)
*Maquette mobile présentée au hackathon : connexion, assistant et suivi des réclamations.*

<table><tr>
<td width="33%" valign="top"><img src="docs/captures/1-connexion.jpg" alt="Connexion par numéro de téléphone et code reçu par SMS."><br><sub>Connexion par numéro de téléphone et code reçu par SMS.</sub></td>
<td width="33%" valign="top"><img src="docs/captures/2-accueil.jpg" alt="Accueil : dépôt d’une réclamation en un geste, accès à l’assistant."><br><sub>Accueil : dépôt d’une réclamation en un geste, accès à l’assistant.</sub></td>
<td width="33%" valign="top"><img src="docs/captures/3-assistant.jpg" alt="Assistant multilingue (français, wolof, anglais). Dans la maquette, les réponses sont simulées."><br><sub>Assistant multilingue (français, wolof, anglais). Dans la maquette, les réponses sont simulées.</sub></td>
</tr><tr>
<td width="33%" valign="top"><img src="docs/captures/4-reclamation.jpg" alt="Formulaire de réclamation : type de problème et description."><br><sub>Formulaire de réclamation : type de problème et description.</sub></td>
<td width="33%" valign="top"><img src="docs/captures/5-suivi.jpg" alt="Suivi des réclamations avec priorité et statut (données de démonstration)."><br><sub>Suivi des réclamations avec priorité et statut (données de démonstration).</sub></td>
</tr></table>

Plus de détails sur le [portfolio](https://khadijah503.github.io/#/projet/senelec).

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
