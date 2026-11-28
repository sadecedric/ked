# ked — LIONEL PCS LE GOAT

Application de chat Next.js pour le projet ked. Le dépôt est autonome et indépendant de `Valdes Pro`.

## Démarrage

1. Installer Node.js (version 20 ou supérieure).
2. Installer les dépendances : `npm install`
3. Copier `.env.local.example` vers `.env.local` et renseigner les variables nécessaires.
4. Démarrer en développement : `npm run dev`
5. Ouvrir http://localhost:3000

`MISTRAL_API_KEY` est nécessaire pour les réponses du chatbot. `DATABASE_URL` active l'historique et le tableau de bord; `ADMIN_PASSWORD` et `ADMIN_SESSION_SECRET` configurent la connexion administrateur.

## Personnalisation

Les informations du projet (nom, code promo, liens partenaires et chaîne WhatsApp) se trouvent dans `lib/config.js` et `config/knowledge.js`.
