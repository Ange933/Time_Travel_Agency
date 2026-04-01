# TimeTravel Agency - Webapp Interactive

Webapp pour une agence de voyage temporel fictive, avec landing page immersive, chatbot IA, recommandations personnalisées et formulaire de réservation.

##  Stack Technique
- HTML5, CSS3, JavaScript (vanilla)
- Node.js + Express (backend API)
- Mistral AI API (`mistral-small-latest`)
- AOS (Animate On Scroll) pour les animations

##  Features implémentées
- Hero vidéo immersive + CTA principal
- Galerie 3 destinations temporelles (Crétacé, Paris 1889, Florence 1504)
- Widget chatbot IA flottant (ouverture/fermeture, design dark + accents dorés)
- Réponses chatbot sur destinations, prix, conseils et FAQ
- Fallback local si l'API IA est indisponible
- Quiz de recommandation personnalisée (4 questions)
- Formulaire de réservation avec validations (dates, voyageurs)
- Interface responsive mobile-first

##  Outils IA utilisés (transparence)
- Assistant de développement : Cursor AI (aide à la génération/édition de code)
- Modèle conversationnel : Mistral AI via API
- Recommandation personnalisée : algorithme local de scoring (quiz)

##  Installation et lancement
1. Installer Node.js 18+
2. Installer les dépendances :
   - `npm install`
3. Créer le fichier d'environnement :
   - PowerShell : `Copy-Item .env.example .env`
4. Ajouter votre clé API dans `.env` :
   - `MISTRAL_API_KEY=...`
5. Lancer le projet :
   - `npm start`
6. Ouvrir l'application :
   - `http://localhost:3000`

##  Variables d'environnement
- `MISTRAL_API_KEY` : clé API Mistral (obligatoire pour l'IA distante)
- `MISTRAL_MODEL` : modèle Mistral (par défaut `mistral-small-latest`)
- `PORT` : port local (par défaut `3000`)

##  Structure du projet
- `index.html` : structure de la page
- `styles.css` : thème visuel + responsive + animations UI
- `script.js` : logique front (chatbot, quiz, réservation, FAQ)
- `server.js` : serveur Express + route `/api/chat`
- `assets/` : images et vidéo

##  Crédits
- API IA : [Mistral AI](https://console.mistral.ai/)
- Animations : [AOS](https://michalsnik.github.io/aos/)
- Typographies : [Google Fonts](https://fonts.google.com/)
- Vidéo hero fallback externe : [Coverr](https://coverr.co/)
- Assets visuels du projet : créés/collectés dans le cadre du Projet 1 TimeTravel Agency

## 🌍 Déploiement (production)

### Option recommandée : Render (backend + IA)
Cette application utilise un backend Node (`server.js`) pour appeler Mistral, donc Render est l'option la plus simple.

1. Mettre le projet sur GitHub.
2. Aller sur [Render](https://render.com/) > New > Blueprint.
3. Connecter le repo et valider `render.yaml` (déjà ajouté).
4. Ajouter `MISTRAL_API_KEY` dans les variables d'environnement.
5. Déployer puis ouvrir l'URL publique.

### Vérification de production (mobile + desktop)
- Hero vidéo et images chargent correctement.
- Widget chatbot s'ouvre/ferme en bas à droite.
- Chatbot répond via Mistral.
- Quiz recommande une destination cohérente.
- Réservation valide correctement les dates.

### Note sur Vercel/Netlify/GitHub Pages
Ces plateformes sont excellentes pour du statique, mais votre chatbot IA dépend d'un backend (`/api/chat`).
Pour garder l'IA en production sans refonte, privilégiez Render ou Railway.

## 📄 Licence
Projet pédagogique - M1/M2 Digital & IA.

