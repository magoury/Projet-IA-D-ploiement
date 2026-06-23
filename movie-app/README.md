# TVMOV - Movie Explorer 🎬

**TVMOV - Movie Explorer** est une application web frontend moderne d'exploration de films, dotée d'une interface utilisateur élégante et immersive inspirée des plus grandes plateformes de streaming (comme Netflix ou Disney+). 

Le projet a été développé en utilisant exclusivement des technologies web natives (HTML5, CSS3, JavaScript Vanilla) combinées à la puissance de **Bootstrap 5** pour garantir une responsivité parfaite et une esthétique premium.

---

## 🌟 Fonctionnalités

*   **Affichage Dynamique :** Une grille moderne et esthétique de cartes de films avec note moyenne, genre, effet de zoom progressif et apparition fluide d'outils complémentaires au survol.

*   **Hero Slider Interactif :** Une grande bannière immersive en haut de page affichant les films phares du moment, avec défilement automatique toutes les 6 secondes ou manuel (flèches suivant/précédent).

*   **Moteur de Recherche en Temps Réel :** Filtrage instantané des films par titre ou par genre au fur et à mesure de la saisie, avec gestion des états vides ("Aucun résultat").

*   **Système de Favoris (localStorage) :** Possibilité d'ajouter ou de retirer un film des favoris via un bouton cœur en surimpression. Les favoris sont stockés localement dans le navigateur pour être conservés d'une session à l'autre.

*   **Filtre par Catégories :** Navigation active via le menu ou la sidebar pour filtrer rapidement par films, séries, émissions télévisées, animations ou favoris uniquement.

*   **Fiche de Détails Premium :** L'ouverture d'un modal fluide de style cinéma affichant le grand visuel de fond, le synopsis complet, le casting, le réalisateur et des boutons d'actions interactives.

*   **Design 100% Responsive :** L'interface s'adapte à tous les écrans. Sur mobile, la sidebar verticale se convertit intelligemment en une barre de navigation basse (Tab Bar), offrant une expérience ergonomique proche d'une application mobile native.

---

## 🛠️ Technologies Utilisées

*   **HTML5** : Structuration sémantique de l'application et optimisation du référencement naturel (SEO).

*   **CSS3** : Design sur mesure haut de gamme (gradients de couleur sombres, effets de flou Glassmorphism, animations et transitions douces, scrollbar stylisée).

*   **Bootstrap 5 (CDN)** : Grille responsive, boutons, menus déroulants et structure des fenêtres modales.

*   **Bootstrap Icons (CDN)** : Pack d'icônes vectorielles modernes et légères.

*   **JavaScript Vanilla (ES6+)** : Logique applicative, gestion du carrousel, manipulation dynamique du DOM et persistance des favoris.

---

## 📁 Structure du Projet

```text
movie-app/
│── index.html          # Page principale contenant le squelette HTML5 de l'application
│── css/
│    └── style.css      # Feuille de style personnalisée (thème sombre, animations, mise en page)
│── js/
│    └── script.js      # Logique de l'application (base de données, recherche, favoris, slider)
│── assets/             # Dossier pour les ressources multimédias (images, icônes)
│    ├── images/
│    └── icons/
└── README.md           # Guide de documentation du projet (ce fichier)
```

