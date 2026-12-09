# Vouchr

Réseau de découverte entre serveurs Discord : le bot affiche des serveurs du même thème, chaque affichage rapporte des crédits, et les crédits servent à être affiché ailleurs.

- `web/` — site vitrine + liste d'attente (Next.js, déployé sur Vercel)
- `bot/` — bot Discord (à venir, déployé sur Railway)

## Lancer le site en local

```bash
cd web
cp .env.example .env.local   # puis remplir les valeurs
npm install
npm run dev                  # http://localhost:3000
```

## Déploiement

1. **Railway** : créer un projet → *Add service* → *Database* → **PostgreSQL**. Copier `DATABASE_PUBLIC_URL` depuis l'onglet *Variables*. La table `waitlist` est créée automatiquement à la première inscription.
2. **Vercel** : *Add New Project* → importer ce dépôt → **Root Directory : `web`**. Ajouter les variables d'environnement :
   - `DATABASE_URL` : l'URL Postgres de Railway
   - `ADMIN_TOKEN` : une longue chaîne aléatoire secrète
   - `NEXT_PUBLIC_SITE_URL` : l'URL du site (ex. `https://vouchrbot.com`)
   - `NEXT_PUBLIC_CONTACT_EMAIL` : l'email de contact affiché dans les pages légales
3. Déployer.

## Récupérer les inscrits

Ouvrir `https://<ton-site>/api/waitlist/export?token=<ADMIN_TOKEN>` : télécharge un CSV (email, pseudo Discord, serveur, lien d'invitation, nombre de membres, thème, langue), prêt pour un outil d'emailing au lancement du bot.

## Compteur du réseau

`/api/stats` renvoie le nombre de serveurs inscrits et leur total de membres, affichés sur la page d'accueil. Le nombre de membres vient du lien d'invitation (API publique de Discord), il est relevé à l'inscription puis rafraîchi toutes les 12 h. Un serveur inscrit par deux admins ne compte qu'une fois. Le compteur reste caché tant qu'il y a moins de `NEXT_PUBLIC_STATS_MIN` serveurs (1 par défaut).
