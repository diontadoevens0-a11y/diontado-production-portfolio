# Ouvrir et lancer DIONTADO PRODUCTION dans Visual Studio Code

## Étape 1 — Télécharger et ouvrir le dossier
1. Téléchargez le projet (ou clonez votre dépôt GitHub) sur votre ordinateur.
2. Ouvrez **Visual Studio Code**.
3. Cliquez sur **Fichier → Ouvrir le dossier...** (*File → Open Folder...*) et sélectionnez le dossier du projet.

## Étape 2 — Lancer le site en local
Dans Visual Studio Code, ouvrez le terminal (**Terminal → Nouveau terminal** ou `Ctrl + ù`), puis tapez ces deux commandes :

```bash
npm install
npm run dev
```

Ouvrez ensuite votre navigateur à l’adresse :
- Site public : `http://localhost:3000`
- Espace administrateur privé : `http://localhost:3000/admin`

## Étape 3 — Où modifier vos pages dans Visual Studio Code
- `index.html` : titre du site, description SEO et polices.
- `src/components/HomePage.tsx` : page d’accueil et portfolio unifié.
- `src/components/AdminPage.tsx` : espace administrateur privé (`/admin`).
- `src/data/diontadoManifest.ts` : tarifs, vidéos, photos de base et numéro WhatsApp (`+221 76 481 23 91`).
- `server.ts` : serveur Express et téléversement sécurisé des photos/vidéos.

## Étape 4 — Mettre en ligne sur GitHub Pages
1. Enregistrez vos modifications et envoyez-les sur GitHub (**Contrôle de code source** dans VS Code → message de commit → **Valider et synchroniser**).
2. Sur GitHub : **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Le workflow `.github/workflows/deploy-pages.yml` compile et publie automatiquement votre site dans `dist/`.
