// Site content — home copy and project data. Consumers import the piece they
// need (content.projects, content.home, ...).

export interface ProjectLink {
  // Small label above the button (e.g. "Site", "Code") — not the clickable text.
  label: string;
  text: string;
  link: string;
}

export interface ProjectImage {
  src: string;
  label?: string;
  // true = short looping muted clip instead of a still, rendered as <video>.
  video?: boolean;
  // true = object-contain instead of the default object-cover, for assets
  // whose own aspect ratio doesn't match the gallery's landscape tiles
  // (e.g. a portrait document) — shown in full instead of cropped to fill.
  contain?: boolean;
  // Required alongside contain: true — width/height, used to size this
  // tile's own container to the image's real shape instead of the
  // gallery's uniform landscape tile width.
  aspectRatio?: number;
}

export interface Project {
  slug: string;
  src: string;
  images: ProjectImage[];
  // Doubles as img alt text, index list entry, and curtain transition label.
  name: string;
  // Shown in the end card, between the project name and its links.
  smallDescription: string;
  // Tags above the title, joined with "-" (e.g. "Web App - Design"). Empty
  // = no headline row.
  headline: string[];
  // Each entry is its own RevealItem line; an empty subtitleLines entry is
  // a paragraph break.
  titleLines: string[];
  subtitleLines: string[];
  tools: string[];
  links: ProjectLink[];
}

interface HomeContent {
  titleLines: string[];
  subtitleLines: string[];
  email: string;
}

interface InfoContent {
  titleLines: string[];
  subtitleLines: string[];
  skills: string[];
  github: string;
}

interface SiteContent {
  home: HomeContent;
  info: InfoContent;
  projects: Project[];
}

export const content: SiteContent = {
  home: {
    titleLines: ["Developpeur", "Full  Stack"],
    subtitleLines: [
      "Des produits web complets, pensés, codés et déployés.",

      "Le dernier : [Vexia](/projects/vexia), qui transforme des vidéos en shorts grâce à l'IA et un studio de montage. 300 vidéos, 15 millions de vues.",

      "",
      "Disponible en CDI, ouvert au freelance.",

      "",
      "La suite, [c'est par ici](/about)",
    ],
    email: "ringressi.anthony@gmail.com",
  },

  info: {
    titleLines: ["Informations"],
    subtitleLines: [
      "Hello, je m'appelle Anthony, développeur web full stack basé à Paris. Je conçois des applications de bout en bout, de l'interface à l'infrastructure.",
      "",
      "J'ai fait mes armes chez [Bene Bono](/projects/bene-bono), sur un site à plus de 10 000 commandes par semaine, où j'ai aussi développé une quinzaine d'outils internes pour les équipes.",
      "",
      "Aujourd'hui, je construis [Vexia](/projects/vexia), une plateforme qui transforme les longues vidéos en shorts grâce à l'IA : plus de 300 vidéos produites et 15 millions de vues. Je la développe seul, avec l'IA à chaque étape, en gardant la main sur tout ce qui part en production.",
      "",
      "À côté, je co-développe Bloomy, un SaaS pour les commerces de proximité, et je fais tourner [Olympe](/projects/olympe), mon écosystème de projets auto-hébergés autour de la musique.",
      "",
      "Je cherche un CDI de développeur full stack, à Paris ou en full remote. N'hésitez pas à m'écrire !",
    ],
    skills: [
      "React",
      "TypeScript",
      "Tailwind",
      "Redux Toolkit",
      "shadcn/ui",
      "Python",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Git",
      "Vitest",
      "Jest",
      "Strapi",
      "Retool",
      "Figma",
      "Claude Code",
      "Gemini",
      "IA/LLM",
      "Anglais",
      "Espagnol",
    ],
    github: "https://github.com/anthony-rgs",
  },

  projects: [
    {
      slug: "spotify-billions-club",
      src: "/media/spotify-billions-club/spotify.webp",
      images: [
        {
          label: "Page d'accueil",
          src: "/media/spotify-billions-club/spotify1.mp4",
          video: true,
        },

        {
          label: "Liste des musiques avec chargement au scroll",
          src: "/media/spotify-billions-club/spotify2.mp4",
          video: true,
        },

        {
          label: "Liste des artistes",
          src: "/media/spotify-billions-club/spotify3.mp4",
          video: true,
        },
        {
          label: "Page d'un artiste",
          src: "/media/spotify-billions-club/spotify4.mp4",
          video: true,
        },
        {
          label: "Liste des albums",
          src: "/media/spotify-billions-club/spotify5.mp4",
          video: true,
        },
        {
          label: "Page d'un album",
          src: "/media/spotify-billions-club/spotify6.mp4",
          video: true,
        },
        {
          label: "Système de filtre",
          src: "/media/spotify-billions-club/spotify7.mp4",
          video: true,
        },
      ],
      name: "Spotify Billions Club",
      smallDescription:
        "Site web listant les chansons Spotify ayant dépassé 1 milliard d'écoutes, avec un design fidèle à l'application originale. \n Données mises à jour automatiquement chaque nuit avec Artemis.",
      headline: ["Scraping", "Automation", "Interface fidèle", "Projet perso"],
      titleLines: ["Spotify", "Billions Club"],
      subtitleLines: [
        'Spotify Billions Club recense toutes les chansons ayant dépassé 1 milliard d\'écoutes sur Spotify (le fameux "Billions Club"), avec leurs albums et artistes.',
        "",
        "L'interface reprend fidèlement le design de Spotify : les animations et les composants ont été étudiés et recréés à la main, pixel par pixel, à partir de l'application originale.",
        "",
        "Les données affichées sont collectées automatiquement chaque nuit par Artemis, ce qui garantit un classement toujours actuel. Petit bonus : chaque titre peut être écouté en extrait directement sur la page.",
      ],
      tools: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS ",
        "Redux Toolkit",
        "React Router",
        "Jest",
        "Axios",
        "Figma",
      ],
      links: [
        {
          label: "Site",
          text: "Voir le site",
          link: "https://spotify-billions.club",
        },
        {
          label: "Code",
          text: "Voir le code",
          link: "https://github.com/olympe-org/elysium",
        },
      ],
    },
    {
      slug: "vexia",
      src: "/media/vexia/vexia.webp",
      images: [
        {
          label: "Accueil",
          src: "/media/vexia/vexia1.mp4",
          video: true,
        },
        {
          label: "Page de connexion",
          src: "/media/vexia/vexia2.mp4",
          video: true,
        },
        {
          label: "Étape 1 : choix du template et du mode",
          src: "/media/vexia/vexia3.mp4",
          video: true,
        },
        {
          label: "Étape 2 : personnalisation du texte",
          src: "/media/vexia/vexia4.mp4",
          video: true,
        },
        {
          label: "Étape 2 : Recherche et sélection d'un extrait YouTube",
          src: "/media/vexia/vexia5.mp4",
          video: true,
        },
        {
          label: "Étape 2 : paramètres de rendu",
          src: "/media/vexia/vexia6.mp4",
          video: true,
        },
        {
          label: "Étape 3 : suivi du rendu en temps réel",
          src: "/media/vexia/vexia7.mp4",
          video: true,
        },
        {
          label: "Rendu final et QR code de téléchargement",
          src: "/media/vexia/vexia8.mp4",
          video: true,
        },
        {
          label: "Email de notification à la fin du rendu",
          src: "/media/vexia/vexia13.webp",
        },
        {
          label: "Page de partage d'une vidéo",
          src: "/media/vexia/vexia10.mp4",
          video: true,
        },
        {
          label: "Profil et historique des rendus",
          src: "/media/vexia/vexia9.mp4",
          video: true,
        },
        {
          label: "Dashboard admin : monitoring et gestion des comptes",
          src: "/media/vexia/vexia12.mp4",
          video: true,
        },
      ],
      name: "Vexia Studio",
      smallDescription:
        "Transforme les longues vidéos YouTube et Twitch en shorts verticaux prêts à publier : l'IA repère les meilleurs moments, Vexia les monte et les sous-titre.",
      headline: [
        "IA",
        "Édition vidéo",
        "Automatisation",
        "SaaS",
        "Full Stack",
      ],
      titleLines: ["Vexia Studio"],
      subtitleLines: [
        "Vexia Studio transforme les longues vidéos YouTube et Twitch en shorts verticaux prêts à publier. Plus de 300 vidéos produites, 15 millions de vues cumulées.",
        "",
        "L'utilisateur colle un lien, l'IA repère les meilleurs moments et leur attribue un score de viralité. Vexia monte ensuite les clips côté serveur, avec titre et sous-titres. Un éditeur permet aussi de tout ajuster directement sur l'aperçu.",
        "",
        "Côté technique : rendu FFmpeg en file de tâches, un Raspberry Pi relié en Tailscale pour contourner le blocage YouTube, des garde-fous sur les coûts de l'IA, et un système de crédits et d'emails automatisés.",
        "",
        "Je l'ai construit seul, avec Claude pour le produit et le design, et deux agents Claude Code en parallèle sur le front et le back. Rien n'est parti en production sans ma relecture.",
      ],
      tools: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "FFmpeg",
        "Gemini",
        "Whisper",
        "yt-dlp",
        "Tailscale",
        "Raspberry Pi",
        "Resend",
        "Claude Code",
      ],
      links: [
        { label: "Site", text: "Voir le site", link: "https://vexia.studio" },
      ],
    },
    {
      slug: "olympe",
      src: "/media/olympe/olympe.webp",
      images: [
        { label: "Section d'accueil", src: "/media/olympe/olympe.webp" },
        {
          label: "Animation d'apparition",
          src: "/media/olympe/olympe1.mp4",
          video: true,
        },
        {
          label: "Architecture de l'écosystème Olympe",
          src: "/media/olympe/olympe2.mp4",
          video: true,
        },
        {
          label: "Liste des interfaces existantes dans Olympe",
          src: "/media/olympe/olympe3.mp4",
          video: true,
        },
        {
          label: "Animation de scroll",
          src: "/media/olympe/olympe4.mp4",
          video: true,
        },
      ],
      name: "Olympe",
      smallDescription:
        "Écosystème personnel de données musicales, auto-hébergé : collecte, stockage et API, du scraping jusqu'à la prod.",
      headline: [
        "Données musicales",
        "Scraping",
        "API",
        "Docker",
        "Auto-hébergement",
        "Full Stack",
      ],
      titleLines: ["Olympe"],
      subtitleLines: [
        "Olympe est mon écosystème personnel de données musicales, entièrement auto-hébergé.",
        "",
        "C'est un projet solo qui automatise la collecte et l'exploitation de ces données, de A à Z. Artemis récupère chaque jour les titres, artistes et albums depuis Spotify, Apple Music et Deezer. Les données sont stockées dans PostgreSQL, puis exposées via une API FastAPI.",
        "",
        "Deux sites en sont nés : [Spotify Billions Club](/projects/spotify-billions-club), qui recense les titres ayant dépassé le milliard d'écoutes (plus de 1 500 titres, mis à jour chaque nuit), et Olympe, qui documente l'écosystème.",
        "",
        "L'ensemble tourne sur un VPS OVH, en conteneurs Docker derrière Caddy, avec des tâches planifiées pour les mises à jour quotidiennes.",
        "",
        "C'est aussi ici qu'est né [Vexia](/projects/vexia), avant de devenir un projet à part entière.",
      ],
      tools: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Cron",
        "Caddy",
        "Playwright",
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "VPS OVH",
      ],
      links: [
        { label: "Site", text: "Voir le site", link: "https://olympe.center" },
        {
          label: "Code",
          text: "Voir le code de Olympe",
          link: "https://github.com/olympe-org/olympe",
        },
        {
          label: "Code",
          text: "Voir l'organisation Olympe",
          link: "https://github.com/olympe-org/",
        },
      ],
    },
    {
      slug: "bene-bono",
      src: "/media/bene-bono/benebono.webp",
      images: [
        {
          label: "Bene Bono",
          src: "/media/bene-bono/benebono.webp",
        },
        {
          label:
            "Espace client dynamique en fonction du jour de la semaine et des états",
          src: "/media/bene-bono/benebono1.webp",
        },
        {
          label: "Catalogue produits et promotions",
          src: "/media/bene-bono/benebono2.mp4",
          video: true,
        },
        {
          label: "Ajout au panier et seuils de livraison",
          src: "/media/bene-bono/benebono3.mp4",
          video: true,
        },
        {
          label: "Détail du panier",
          src: "/media/bene-bono/benebono4.mp4",
          video: true,
        },
        {
          label: "Flow de sélection du point de retrait",
          src: "/media/bene-bono/benebono5.mp4",
          video: true,
        },
        {
          label: "Récapitulatif de commande",
          src: "/media/bene-bono/benebono6.mp4",
          video: true,
        },
        {
          label: "Animation de chargement",
          src: "/media/bene-bono/benebono7.mp4",
          video: true,
        },
        {
          label: "Menu de navigation",
          src: "/media/bene-bono/benebono8.mp4",
          video: true,
        },
      ],
      name: "Bene Bono",
      smallDescription:
        "Développeur front-end pendant 2 ans et demi chez Bene Bono, startup française de lutte contre le gaspillage alimentaire (+10K utilisateurs).",
      headline: ["Application Web", "Développeur Front End", "CDI"],
      titleLines: ["Bene Bono"],
      subtitleLines: [
        "Développeur front-end pendant 2 ans et demi chez Bene Bono.",
        "",
        "Bene Bono est une startup française qui lutte contre le gaspillage alimentaire en commercialisant des produits rejetés par les circuits classiques, directement issus de producteurs partenaires (+10K utilisateurs)",
        "",
        "Au cours de ces deux années, j'ai développé l'espace client web, intégré de nouvelles fonctionnalités à partir de maquettes et de specs fonctionnelles en lien avec les équipes produit, créé des applications internes via Retool pour différents services, et contribué aux revues de code ainsi qu'à la documentation pour garantir la qualité du code.",
        "Certaines régions desservies avaient des spécificités fonctionnelles propres, ce qui a nécessité une architecture rigoureuse pour garder un code propre et maintenable.",
      ],
      tools: [
        "React",
        "Tailwind CSS",
        "Vite",
        "Redux Toolkit",
        "Retool",
        "Figma",
      ],
      links: [
        {
          label: "Site",
          text: "Voir le site",
          link: "https://benebono.fr",
        },
      ],
    },
    {
      slug: "latelier-12",
      src: "/media/latelier-12/latelier.webp",
      images: [
        {
          src: "/media/latelier-12/latelier1.mp4",
          video: true,
          label: "Haut de page et prix",
        },
        {
          src: "/media/latelier-12/latelier2.mp4",
          video: true,
          label: "Présentation des produits",
        },
        {
          src: "/media/latelier-12/latelier3.mp4",
          video: true,
          label: "Galerie photos",
        },
        {
          src: "/media/latelier-12/latelier4.webp",
          label: "Informations complémentaires",
        },
        {
          src: "/media/latelier-12/latelier5.webp",
          label: "Interface administrateur Strapi",
        },
        {
          src: "/media/latelier-12/latelier6.webp",
          label:
            "Page cachée permettant à la responsable de télécharger la liste des prix en PDF",
        },
        {
          src: "/media/latelier-12/latelier7.webp",
          contain: true,
          aspectRatio: 1191 / 1684,
          label: "Liste des prix exportée en PDF",
        },
      ],
      name: "L'atelier 12",
      smallDescription:
        "Site vitrine sur mesure pour un salon de coiffure parisien.",
      headline: ["Full Stack", "Freelance", "Headless CMS"],
      titleLines: ["L'atelier 12"],
      subtitleLines: [
        "Site vitrine sur mesure pour un salon de coiffure parisien, avec un espace boutique pour présenter les produits, une galerie photo en 3D interactive, et un espace d'administration simple permettant à la gérante de tout gérer elle-même sans jamais toucher au code: produits, tarifs, horaires, photos.",
        "",
        "Le back Strapi est déployé sur un VPS OVH, avec les images stockées directement sur le serveur.",
      ],
      tools: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
        "Strapi",
        "VPS OVH",
      ],
      links: [
        {
          label: "Site",
          text: "Voir le site",
          link: "https://latelier12.fr",
        },
      ],
    },
    {
      slug: "ebay-product-finder",
      src: "/media/ebay-product-finder/ebay.webp",
      images: [
        {
          src: "/media/ebay-product-finder/ebay1.mp4",
          video: true,
          label: "Demonstration d'une recherche",
        },
        {
          src: "/media/ebay-product-finder/ebay2.webp",
          label: "Recherche avec les ventes réussies",
        },
        {
          src: "/media/ebay-product-finder/ebay3.webp",
          label: "Ventes réussies",
        },
        {
          src: "/media/ebay-product-finder/ebay4.webp",
          label: "Recherche classique",
        },
        {
          src: "/media/ebay-product-finder/ebay5.webp",
          label: "Produits en vente",
        },
      ],
      name: "Ebay Product Finder",
      smallDescription:
        "Extension Chrome permettant de rechercher un produit sur eBay et d'afficher les ventes déjà conclues afin d'estimer sa valeur marchande ou de pouvoir acheter un produit plus rapidement.",
      headline: ["Extension Chrome", "Ebay", "E-commerce"],
      titleLines: ["Ebay  Product", "Finder"],
      subtitleLines: [
        "Extension Chrome conçue pour rechercher un produit sur eBay et afficher les ventes déjà conclues afin d'estimer sa valeur marchande et de faciliter l'achat ou la vente.",
        "Elle offre une interface multilingue, des options de personnalisation et un accès rapide depuis le navigateur, avec pour objectif d'aider à comparer les prix et gagner du temps dans les recherches.",
        "",
        "L'extension permet de faire gagner du temps, par exemple, aux revendeurs et aux collectionneurs.",
        "",
        "+50 utilisateurs par semaines et +1000 téléchargements.",
      ],
      tools: [
        "JavaScript",
        "Chrome Extension",
        "Manifest V3",
        "Chrome storage",
        "Browser tabs",
      ],
      links: [
        {
          label: "Extension",
          text: "Voir l'extension",
          link: "https://chromewebstore.google.com/detail/ebay-productfinder/onigmpijginpflgolbaceloncinpokgo?authuser=0&hl=fr",
        },
        {
          label: "Code",
          text: "Voir le code",
          link: "https://github.com/anthony-rgs/eBay-productFinder",
        },
      ],
    },
  ],
};
