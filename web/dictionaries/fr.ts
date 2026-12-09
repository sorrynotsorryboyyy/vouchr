export const fr = {
  meta: {
    title: "Vouchr — Fais grandir ton serveur Discord, gratuitement",
    description:
      "Vouchr fait découvrir ton serveur Discord aux communautés de ton thème. Affiche des serveurs, gagne des crédits, sois affiché ailleurs. Inscris-toi à l'accès anticipé.",
  },
  nav: {
    how: "Fonctionnement",
    pricing: "Tarifs",
    faq: "FAQ",
    cta: "Accès anticipé",
  },
  hero: {
    badge: "Bientôt disponible — inscriptions ouvertes",
    title: "Fais grandir ton serveur Discord,",
    titleAccent: "gratuitement.",
    subtitle:
      "Vouchr fait découvrir ton serveur aux communautés qui parlent du même sujet que toi. Tu affiches des serveurs de ton thème, tu gagnes des crédits, et ton serveur est affiché partout ailleurs.",
    primary: "Rejoindre la liste d'attente",
    secondary: "Comment ça marche",
    preview: {
      header: "🔎 Serveurs Minecraft à découvrir",
      footer: "Proposé par Vouchr · annonces modérées",
      servers: [
        { name: "Pixel Builders", desc: "Constructions créatives et concours chaque semaine", members: "2,4k membres" },
        { name: "Redstone Lab", desc: "Mécanismes, fermes et entraide technique", members: "860 membres" },
        { name: "Survie Chill FR", desc: "Serveur survie sans grief, ambiance détendue", members: "1,1k membres" },
      ],
      join: "Rejoindre",
      channel: "#découvertes",
    },
  },
  how: {
    title: "Comment ça marche",
    subtitle: "Trois étapes. Aucun argent à avancer.",
    steps: [
      {
        title: "Ajoute Vouchr",
        text: "Invite le bot sur ton serveur, choisis ton thème et le salon où afficher les découvertes.",
      },
      {
        title: "Affiche des serveurs de ton thème",
        text: "Vouchr publie régulièrement une sélection de serveurs proches du tien. Tu choisis la fréquence : jamais de spam.",
      },
      {
        title: "Gagne des crédits, sois découvert",
        text: "Chaque affichage te rapporte des crédits. Ils servent à présenter ton serveur sur les autres serveurs du réseau.",
      },
    ],
  },
  themes: {
    title: "Pour toutes les communautés",
    subtitle: "Ton serveur n'est montré qu'aux communautés de ton thème.",
    list: ["Gaming", "Minecraft", "Développement", "Sport", "Musique", "Art & design", "Anime & manga", "Études", "Crypto & finance", "Roleplay", "Tech", "Langues", "Créateurs de contenu", "Et bien d'autres…"],
  },
  features: {
    title: "Pourquoi Vouchr",
    list: [
      { title: "Ciblé par thème", text: "Ton serveur est présenté à des gens déjà intéressés par ton sujet. Des membres qui restent." },
      { title: "Zéro spam", text: "Un message groupé, à la fréquence choisie par l'admin. Ta communauté reste tranquille." },
      { title: "Annonces modérées", text: "Chaque serveur est vérifié avant d'entrer dans le réseau. Pas d'arnaques, pas de contenu douteux." },
      { title: "Résultats mesurés", text: "Un lien d'invitation unique par campagne : tu vois exactement combien de membres Vouchr t'a apportés." },
    ],
  },
  pricing: {
    title: "Tarifs",
    subtitle: "Gratuit pour toujours. Des options pour aller plus vite.",
    soon: "Au lancement",
    perWeek: "/semaine",
    perMonth: "/mois",
    plans: [
      {
        name: "Gratuit",
        price: "0 €",
        period: "",
        desc: "Échange de visibilité",
        features: ["Affiche 2 serveurs, sois affiché 1 fois", "Ciblage par thème", "Statistiques de base"],
        highlight: false,
      },
      {
        name: "Boost",
        price: "4,99 €",
        period: "",
        desc: "Un coup d'accélérateur",
        features: ["~500 affichages ciblés", "Sans avoir à gagner de crédits", "Suivi des membres gagnés"],
        highlight: true,
      },
      {
        name: "Mise en avant",
        price: "9,99 €",
        period: "/semaine",
        desc: "La première place",
        features: ["Ton serveur en tête des découvertes", "Sur tous les serveurs de ton thème", "Visuel personnalisé"],
        highlight: false,
      },
      {
        name: "Premium",
        price: "4,99 €",
        period: "/mois",
        desc: "Pour les serveurs ambitieux",
        features: ["Ratio amélioré (3 pour 2)", "Statistiques détaillées", "Annonce avec image", "Plusieurs thèmes"],
        highlight: false,
      },
    ],
    note: "Prix indicatifs, susceptibles d'évoluer d'ici le lancement.",
  },
  waitlist: {
    title: "Rejoins l'accès anticipé",
    subtitle:
      "Inscris ton serveur dès maintenant. Tu seras prévenu en premier à la sortie du bot, et les premiers inscrits recevront des crédits bonus pour démarrer.",
    email: "Ton email",
    emailPlaceholder: "toi@exemple.com",
    discord: "Ton pseudo Discord",
    discordPlaceholder: "pseudo",
    optional: "facultatif",
    serverName: "Nom de ton serveur",
    serverNamePlaceholder: "Mon super serveur",
    invite: "Lien d'invitation du serveur",
    invitePlaceholder: "https://discord.gg/…",
    members: "Nombre de membres",
    membersOptions: [
      { value: "lt100", label: "Moins de 100" },
      { value: "100-1k", label: "100 à 1 000" },
      { value: "1k-10k", label: "1 000 à 10 000" },
      { value: "gt10k", label: "Plus de 10 000" },
    ],
    theme: "Thème principal",
    themeOptions: [
      { value: "gaming", label: "Gaming" },
      { value: "minecraft", label: "Minecraft" },
      { value: "dev", label: "Développement / Tech" },
      { value: "sport", label: "Sport" },
      { value: "music", label: "Musique" },
      { value: "art", label: "Art & design" },
      { value: "anime", label: "Anime & manga" },
      { value: "study", label: "Études" },
      { value: "finance", label: "Crypto & finance" },
      { value: "roleplay", label: "Roleplay" },
      { value: "creator", label: "Créateur de contenu" },
      { value: "other", label: "Autre" },
    ],
    choose: "Choisir…",
    counter: "{n} serveurs déjà inscrits",
    consent: "J'accepte d'être contacté par email au sujet du lancement de Vouchr. Je peux me désinscrire à tout moment.",
    privacyLink: "Politique de confidentialité",
    submit: "M'inscrire",
    submitting: "Inscription…",
    success: "C'est noté ! On te prévient dès que Vouchr est disponible. 🎉",
    errors: {
      generic: "Une erreur est survenue. Réessaie dans un instant.",
      invalid: "Vérifie les champs du formulaire.",
    },
  },
  faq: {
    title: "Questions fréquentes",
    list: [
      {
        q: "Vouchr est-il vraiment gratuit ?",
        a: "Oui. L'échange de visibilité est gratuit pour toujours : tu affiches des serveurs de ton thème et tu es affiché en retour. Les options payantes servent seulement à aller plus vite.",
      },
      {
        q: "Est-ce que ça respecte les règles de Discord ?",
        a: "Oui. Vouchr n'envoie aucun message non sollicité : c'est l'admin qui installe le bot et choisit le salon et la fréquence. Vouchr ne récompense jamais les membres qui rejoignent un serveur.",
      },
      {
        q: "Mes membres vont-ils être spammés ?",
        a: "Non. Vouchr publie un seul message groupé, à la fréquence que tu choisis (par exemple une fois par jour ou par semaine), dans le salon de ton choix.",
      },
      {
        q: "Les crédits ont-ils une valeur en argent ?",
        a: "Non. Les crédits servent uniquement à faire afficher ton serveur dans le réseau Vouchr. Ils ne peuvent être ni retirés, ni échangés contre de l'argent.",
      },
      {
        q: "Quand le bot sera-t-il disponible ?",
        a: "Très bientôt. Inscris-toi à la liste d'attente : tu seras prévenu en premier, avec des crédits bonus pour démarrer.",
      },
    ],
  },
  footer: {
    tagline: "Le réseau de découverte entre serveurs Discord.",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    disclaimer: "Vouchr n'est pas affilié à Discord Inc. Discord est une marque de Discord Inc.",
    language: "Langue",
  },
  notFound: {
    title: "Oups, cette page a sauté ailleurs !",
    text: "La page que tu cherches n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
  },
  legal: {
    back: "← Retour à l'accueil",
    legalTitle: "Mentions légales",
    legalBody: [
      ["Éditeur du site", "[Nom et prénom ou raison sociale] — [Statut, ex. micro-entreprise] — SIRET : [à compléter] — Adresse : [à compléter]."],
      ["Contact", "Email : {email}"],
      ["Directeur de la publication", "[Nom et prénom]"],
      ["Hébergement", "Site hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. Données hébergées par Railway Corporation."],
      ["Marques", "Vouchr n'est pas affilié à Discord Inc. Discord est une marque déposée de Discord Inc."],
    ],
    privacyTitle: "Politique de confidentialité",
    privacyBody: [
      ["Données collectées", "Lors de ton inscription à la liste d'attente : ton email, et si tu les fournis, ton pseudo Discord, le nom, le lien d'invitation, la taille et le thème de ton serveur, ainsi que la langue du site."],
      ["Finalité", "Te prévenir du lancement de Vouchr et préparer l'ouverture du réseau (adapter les thèmes disponibles). Tes données ne sont jamais vendues ni partagées avec des tiers à des fins commerciales."],
      ["Base légale", "Ton consentement, que tu donnes en cochant la case du formulaire et que tu peux retirer à tout moment."],
      ["Durée de conservation", "Jusqu'au lancement du service, puis au maximum 12 mois si tu n'y donnes pas suite, ou jusqu'à ta demande de suppression."],
      ["Mesure d'audience", "Le site utilise Vercel Analytics pour compter les visites de façon anonyme, sans cookies et sans suivi d'une personne d'un site à l'autre."],
      ["Hébergement", "Les données sont stockées chez Railway Corporation (base de données) et le site est servi par Vercel Inc."],
      ["Tes droits", "Tu peux demander l'accès, la rectification ou la suppression de tes données à tout moment en écrivant à {email}. Tu peux aussi saisir la CNIL (cnil.fr)."],
    ],
  },
};

export type Dictionary = typeof fr;
