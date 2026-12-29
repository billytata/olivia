# OLIVIA — Marketplace de mode de luxe de seconde main

Application web progressive (PWA) multi-plateforme (Web, Desktop, iOS, Android) accompagnée de ses spécifications **PRD** et **TRD** complètes en français.

## Documentation
- [PRD — Product Requirements Document](./docs/PRD.md)
- [TRD — Technical Requirements Document](./docs/TRD.md)

## Développement local
```bash
npm install
npm run dev
```

## Build de production
```bash
npm run build
npm run preview
```

## Déploiement gratuit
Le projet inclut des configurations prêtes à l'emploi pour :
- **GitHub Pages** : `.github/workflows/deploy.yml`
- **Netlify** : `netlify.toml` et `public/_redirects` (ou glisser-déposer `dist/` sur Netlify Drop)
- **Vercel** : `vercel.json`
- **Cloudflare Pages** : dossier de build `dist`
