# Déployer AulaViva sur Render

1. Pousse ce dossier sur GitHub (voir commandes ci-dessous).
2. Va sur https://render.com, connecte-toi avec GitHub.
3. « New + » puis « Blueprint » (ou « Web Service »), et choisis ton dépôt.
   Render lit `render.yaml` et configure tout automatiquement.
4. Quand Render le demande, colle ta clé dans `GEMINI_API_KEY`
   (clé à créer sur https://aistudio.google.com/apikey).
5. Clique sur « Deploy ». Après quelques minutes, ton app a une adresse
   du type https://aulaviva.onrender.com

## Pousser sur GitHub
    git init
    git add .
    git commit -m "AulaViva"
    git branch -M main
    git remote add origin https://github.com/TON_COMPTE/AulaViva-version1.git
    git push -u origin main --force

## Notes
- Plan gratuit : l'app s'endort après ~15 min sans visite, le premier
  chargement peut prendre ~1 minute.
- Ne mets jamais la clé Gemini dans le code ni dans GitHub.
- Test en local : `npm install`, créer `.env.local` avec GEMINI_API_KEY, `npm run dev`.
