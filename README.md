# Outils MASE — PWA Mobile

Application mobile installable (**PWA** iOS & Android) donnant un accès direct aux 5 Google Forms terrain, sans connexion ni espace d'administration :

1. **Audit Agence**
2. **Audit Chantier**
3. **Revue de véhicule**
4. **Déclaration QSSE & Terrain**
5. **Enregistrement QSSE**

## Modifier la liste des formulaires

Ouvrez `docs/app.js` et modifiez le tableau `FORMS` en haut du fichier (titre, sous-titre et URL `/viewform` du Google Form).

## Lancer en local

```bash
npm install
npm start
```

L'application démarre sur `http://localhost:8080`.

## Déployer sur Google Cloud Run (compte Workspace)

```bash
gcloud run deploy outils-mase \
  --source . \
  --region europe-west1 \
  --allow-unauthenticated
```

*(Comme le dossier `public/` est 100 % statique, vous pouvez aussi l'héberger directement sur Firebase Hosting, GitHub Pages ou tout serveur web statique.)*

## Installer sur mobile

- **Android (Chrome)** : ouvrez l'URL déployée puis appuyez sur **Installer** (ou menu `⋮` → *Ajouter à l'écran d'accueil*).
- **iOS (Safari)** : ouvrez l'URL déployée, touchez **Partager** puis **Sur l'écran d'accueil**.
