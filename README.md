# Agri-Tech — Projet final prêt à héberger

## Contenu

- `index.html`
- `styles.css`
- `script.js`
- `CHECKLIST.md`
- `security-headers.txt`
- `README.md`

## Modifications obligatoires avant publication

1. Dans `script.js`, remplacer :

```js
whatsappNumber: '50900000000'
```

par le vrai numéro WhatsApp.

2. Dans `index.html`, remplacer :
- `+509 XXXX XXXX`
- `contact@agritech.ht`
- tous les `href="#"` des réseaux sociaux

3. Remplacer progressivement les images externes par vos vraies photos Agri-Tech.

## Tester dans VS Code

1. Ouvrir le dossier
2. Installer l’extension Live Server
3. Clic droit sur `index.html`
4. Open with Live Server

## Hébergement recommandé

- Netlify
- Vercel
- GitHub Pages

## Audit effectué

- JS séparé du HTML
- CSS séparé
- Protection contre injection HTML via `escapeHtml`
- Nettoyage du numéro de téléphone
- Menu mobile corrigé avec `aria-expanded`
- Carousel sécurisé
- Tests console ajoutés
- Respect du mode `prefers-reduced-motion`
