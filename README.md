# CommunityHub

Plateforme communautaire : les membres créent des événements, proposent leurs compétences, échangent des messages et développent leur réseau.

Projet de formation — front React qui consomme une API PHP fournie.

## Fonctionnalités

**Compte**
- Inscription (utilisateur ou organisateur), connexion par pseudo ou email, déconnexion
- Dashboard avec profil, passage premium (paiement Stripe simulé)

**Membres premium**
- Compétences : ajout (titre, description, prix journalier) et liste
- Contacts : demande, validation par l'autre membre, envoi de messages
- Messages reçus avec filtre

**Événements**
- Liste façon boutique avec filtres (texte, distanciel / présentiel, gratuit / payant)
- Détail, inscription (paiement simulé avec 10 % de taxe pour le site), message « complet » quand la limite est atteinte
- Forum de discussion sous chaque événement
- Création d'événement (organisateurs premium) avec validations de dates
- Catégories (administrateur)
- Dashboard : mes inscriptions et mes événements (en cours / passés), statistiques

## Stack

React 19 · Vite · React Router · React Bootstrap · Redux Toolkit · React Hook Form

## Installation

```bash
npm install
cp .env.example .env   # puis renseigner les variables
npm run dev
```

Variables d'environnement :

| Variable | Rôle |
|---|---|
| `VITE_API_URL` | URL de l'API |
| `VITE_PROJECT_KEY` | Clé envoyée dans le header `X-Project-Key` |
| `VITE_STRIPE_PAYMENT_LINK` | (optionnel) Payment Link Stripe **en mode test** (`https://buy.stripe.com/test_...`) |

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : build de production (dossier `dist`)
- `npm run lint` : analyse du code
- `npm test` : lance les tests (Vitest + Testing Library), `npm run test:watch` en continu

## Structure

```
src/
  app/         store Redux, helper de thunks
  features/    slices Redux (auth, skills, contacts, messages, payments, events)
  pages/       une page par route
  components/  composants réutilisables (layout, événements, champs de formulaire)
  routes/      routeur, routes protégées (connecté, premium)
  services/    client HTTP (api.js), mémoire des inscriptions
  styles/      charte graphique (theme.css)
```

## Déploiement (Netlify)

- Build : `npm run build` — dossier publié : `dist`
- Ajouter `VITE_API_URL` et `VITE_PROJECT_KEY` dans les variables d'environnement du site
- `netlify.toml` et `public/_redirects` redirigent toutes les URLs vers `index.html` (React Router)

## Limites connues

- Le paiement (premium et événements payants) est **simulé**, il n'y a pas de vrai Stripe.
- L'API ne fournit pas la liste des inscriptions d'un utilisateur : le site la mémorise dans le navigateur (`localStorage`).
- Les routes d'API du formulaire de contact du site, de la modération des messages et du paiement aux organisateurs n'ont pas été trouvées : ces boutons sont en place mais non fonctionnels côté serveur.

## Monétisation Stripe (mode test)

Un bouton « Payer avec Stripe (mode test) » apparaît sur la page premium si `VITE_STRIPE_PAYMENT_LINK` contient un Payment Link **de test**. Garde-fous : un lien live est refusé, et l'outil est désactivé dans le build de production. Carte de test : `4242 4242 4242 4242`.

## Tests

Vitest + jsdom + Testing Library. Le fichier `src/test/setup.js` charge `jest-dom` et nettoie le DOM entre les tests.

## Documents

- `COMPTE_ADMIN.txt` : compte administrateur et passage d'un membre en admin
- `CAS_D_USAGE.txt` : exemples d'utilisation de l'application
