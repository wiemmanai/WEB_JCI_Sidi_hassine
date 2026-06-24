# JCI Sidi Hassine – Site Web (structure organisée)

## 📁 Structure du projet

```
/
├── index.html              # Page d'accueil
├── about.html               # À propos
├── act.html                 # Activités (anciennement "Act.html")
├── annee.html                # Page "Nos activités" / spécialités
├── contact.html              # Page contact (chat)
├── equipe.html                # Page équipe
├── css/                            # Toutes les feuilles de style
│   ├── style.css
│   ├── about.css
│   ├── act.css
│   ├── contact.css
│   ├── equipe.css
│   ├── login.css
│   ├── registration.css
│   ├── student.css
│   └── Specialities.css
├── js/                              # Tous les scripts JavaScript
│   ├── script.js
│   ├── contact.js
│   ├── equipe.js
│   ├── login.js
│   └── registration.js
└── images/                            # Toutes les images (logos, photos d'équipe, partenaires...)
```

## ✅ Ce qui a été fait

- Les fichiers étaient tous mélangés dans un seul dossier (95 fichiers à la racine). Ils sont maintenant rangés par type : `css/`, `js/`, `images/`, et les pages HTML/PHP restent à la racine (nécessaire pour que les liens et le PHP fonctionnent simplement).
- Tous les chemins (`href`, `src`, `url()` en CSS) ont été mis à jour pour pointer vers les nouveaux dossiers.
- **`Act.html` → `act.html`** et **`Login.html` → `login.html`** : renommés en minuscules. C'est important car la plupart des hébergeurs web tournent sur Linux, où les noms de fichiers sont **sensibles à la casse** (contrairement à Windows). Le fichier `logout.php` redirige déjà vers `login.html` en minuscules — avec l'ancien nom `Login.html`, ce lien aurait été cassé une fois hébergé sur un serveur Linux.
- Le lien dans `student.html` vers la page de connexion a été corrigé en conséquence.

## ⚠️ Problèmes déjà présents dans les fichiers d'origine (non liés au rangement)

Ces éléments étaient déjà manquants ou cassés avant la réorganisation — je ne les ai pas inventés ni supprimés, je les signale pour que vous puissiez les corriger :

- **`registration.html`** est référencé depuis `login.html` mais n'existe pas dans le projet (seuls `registration.css` et `registration.js` sont présents).
- **`Specialties.html`** est référencé depuis `contact.html` et `student.html` mais n'existe pas.
- Le PDF **"Guide pratique des études en master 2024_2025.pdf"** (lié depuis `annee.html`) n'est pas inclus.
- Plusieurs images sont référencées mais absentes du dossier `images/` : `lo-removebg-preview.png`, `student.jpg`, et une série de photos d'étudiants (`55.jpg`, `5555.jpg`, `9.jpg`, `DHH.jpg`, `a.png`, `c.jpg`, `d.jpg`, `f.jpg`, `m.jpg`, `n.jpg`, `o.jpg`, `r.jpg`, `t.jpg`, `w.jpg`) utilisées dans `student.html`.
- La page `act.html` n'est liée depuis aucun menu de navigation actuellement (page orpheline) — peut-être volontaire, mais à vérifier.

## 🚀 Pour héberger ce site

- Il vous faut un hébergement supportant **PHP** (sessions) pour que la connexion, l'inscription et le chat de contact fonctionnent (`login.php`, `register.php`, `contact.php`, `logout.php`).
- Le système d'inscription actuel stocke les données utilisateur uniquement en **session PHP** (pas de base de données) : les comptes ne sont donc pas persistants entre les visites/navigateurs. À garder en tête si vous voulez un vrai système de comptes plus tard.
- Uploadez simplement tout le contenu de ce dossier à la racine de votre espace web (ex: `public_html/` ou `www/`).
