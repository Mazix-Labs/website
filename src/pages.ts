/* The pages people reach from a search. Each one answers one question a buyer
   types into Google, in English and in French. `scene` picks the 3D shape. */
export type Lang = 'en' | 'fr';
export type Page = {
  path: string;
  /** The same page in the other language. */
  other: string;
  lang: Lang;
  scene: number;
  menu: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { h: string; p?: string[]; list?: [string, string][] }[];
  faq: [string, string][];
};

export const CAL = 'https://cal.com/aksel-bouhachmoud-viznln/30min';

export const PAGES: Page[] = [
  {
    path: '/ai-agents/',
    other: '/fr/agents-ia/',
    lang: 'en',
    scene: 2,
    menu: 'AI agents',
    title: 'AI Agent Development for Companies | MAZIX, Paris',
    description:
      'We design and build AI agents that do real work inside your company: answering, sorting, preparing and following up, connected to the tools you already use.',
    h1: 'AI agents that take real work off your team',
    intro:
      'An AI agent reads what comes in, decides what to do with it, and does it in your own tools. We design, build and run agents for companies that want results in production, not another demo.',
    sections: [
      {
        h: 'What an AI agent can do for you',
        p: [
          'The best first agent is rarely the most ambitious one. It handles a task your team repeats every day, follows rules you can write down, and hands over to a person when it isn’t sure.',
        ],
        list: [
          [
            'Customer requests',
            'Read each message, find the order or the file, and prepare a reply for someone to approve.',
          ],
          [
            'Quotes and proposals',
            'Turn a call or an email into a first quote, using your own prices and conditions.',
          ],
          [
            'Documents',
            'Pull the right details out of invoices, contracts and forms, check them, and enter them in your system.',
          ],
          [
            'Internal questions',
            'Answer your team from your own documents, and show where each answer comes from.',
          ],
          [
            'Follow-up',
            'Notice what is late, missing or unpaid, and chase it before it becomes a problem.',
          ],
        ],
      },
      {
        h: 'Why many agents never leave the demo',
        p: [
          'A demo only has to work once. An agent in your company has to work on a bad scan, a half-finished email and a customer who changes their mind.',
          'So we test every agent on real examples from your work before it goes live. We decide with you what it may do alone and what needs a person. And we record what it does, so you can always see why it made a choice.',
        ],
      },
      {
        h: 'How we build your agent',
        list: [
          [
            'Blueprint, 2 to 4 weeks',
            'We study the task, the data and the tools, and give you a design, a roadmap and a firm quote. It’s yours to keep, whoever builds it.',
          ],
          [
            'Build, weeks to months',
            'We connect the agent to your tools, test it on real cases, and put it to work with your team.',
          ],
          [
            'After launch',
            'You own the code, the data and the documentation. We can maintain it, or your team can run it without us.',
          ],
        ],
      },
    ],
    faq: [
      [
        'What is the difference between a chatbot and an AI agent?',
        'A chatbot answers questions. An agent also acts: it looks things up, fills in records, prepares documents and follows a task through to the end, inside limits you set.',
      ],
      [
        'Will it work with the software we already have?',
        'Usually, yes. Most business tools offer a way to connect. We check this during the Blueprint, before you commit to a build.',
      ],
      [
        'Is our data safe?',
        'We plan privacy, access rights and hosting from the first day. Systems can be hosted in the EU, and we agree with you what data each AI model may see.',
      ],
      [
        'How much does an AI agent cost?',
        'It depends on the task and on the tools it has to connect to. Book a call, describe the work, and ask for a quote.',
      ],
    ],
  },
  {
    path: '/ai-automation/',
    other: '/fr/automatisation-ia/',
    lang: 'en',
    scene: 3,
    menu: 'AI automation',
    title: 'AI Automation for Business Processes | MAZIX, Paris',
    description:
      'Stop retyping, chasing and copying between tools. We automate business processes with software and AI your team will actually use. Paris studio, clients across Europe.',
    h1: 'AI automation for the work nobody should do by hand',
    intro:
      'Information gets typed three times, approvals wait in an inbox, and someone spends Friday building the same report. We find those steps, automate them, and keep people in charge of the decisions that matter.',
    sections: [
      {
        h: 'Processes worth automating first',
        p: [
          'Look for work that happens often, follows a pattern and causes trouble when it’s late. These are common places to start.',
        ],
        list: [
          [
            'Orders and bookings',
            'From a call, form or email to a clean record, with a confirmation sent.',
          ],
          ['Invoices and payments', 'Prepare, check, send and remind, without retyping a number.'],
          [
            'Onboarding',
            'Collect documents, create accounts and tell each person what comes next.',
          ],
          [
            'Planning and field work',
            'Jobs, photos and signatures on a phone, visible in the office straight away.',
          ],
          ['Reports', 'Figures that update themselves, from the systems you already use.'],
        ],
      },
      {
        h: 'Automation, AI, or neither?',
        p: [
          'Not everything needs AI. When the rules are clear, ordinary software is cheaper, faster and easier to trust. AI earns its place when the input is messy: free text, scans, voice notes, documents that all look different.',
          'Sometimes the right answer is to drop the step altogether. We’ll tell you which one it is, even if that means less work for us.',
        ],
      },
      {
        h: 'How we work with you',
        list: [
          [
            'Find the bottleneck',
            'We follow the work as it really happens, including the spreadsheets nobody mentions.',
          ],
          [
            'Fix the process first',
            'Automating a bad process only makes it go wrong faster. We simplify it, then build.',
          ],
          ['Keep people in the loop', 'Your team approves what matters and can always step in.'],
          [
            'Measure it',
            'We agree on one number before we start, such as hours, delay or errors, and check that it moves.',
          ],
        ],
      },
    ],
    faq: [
      [
        'Do we need to replace our current tools?',
        'Often not. We connect the tools that work and replace only what holds you back.',
      ],
      [
        'We still use paper and spreadsheets. Is it too early for us?',
        'No. That’s a good place to start, because the gains are easy to see. We begin with one process and grow from there.',
      ],
      [
        'How long does a project take?',
        'The Blueprint takes 2 to 4 weeks. A build takes weeks to months, depending on its size. You get a fixed price and timeline before it starts.',
      ],
      [
        'Do you work outside Paris?',
        'Yes. We’re based in Paris and work remotely with companies across Europe and beyond.',
      ],
    ],
  },
  {
    path: '/custom-software/',
    other: '/fr/logiciel-sur-mesure/',
    lang: 'en',
    scene: 0,
    menu: 'Custom software',
    title: 'Custom Software Development with AI | MAZIX, Paris',
    description:
      'Web apps, mobile apps and internal platforms designed around how your company works, with AI where it helps. Fixed price after a short diagnostic.',
    h1: 'Custom software built around how you work',
    intro:
      'When no product on the market fits, your team starts bending to the software. We do the opposite: web apps, mobile apps and internal platforms designed around your business, with AI built in where it helps.',
    sections: [
      {
        h: 'When custom software makes sense',
        list: [
          [
            'Your method is your advantage',
            'You do something your own way, and ready-made tools would flatten it.',
          ],
          [
            'You pay for five tools and still use a spreadsheet',
            'One system can replace the patchwork and the copying in between.',
          ],
          [
            'You want to sell what you know',
            'Turn your expertise into a product your clients can use without you in the room.',
          ],
          [
            'You are starting something new',
            'Go from an idea to a first version that real people can use.',
          ],
        ],
      },
      {
        h: 'An example: Identity World',
        p: [
          'Identity World, a personal and organisational development company in Sweden, had its own coaching method. It lived in documents and spreadsheets, and every programme was run by hand.',
          'We started with a Blueprint: how the process works, what to digitise, a specification and a roadmap with a fixed quote. Then came the build, a multilingual platform that covers preparation, the coaching day and the follow-up, with separate spaces for participants, coaches and administrators. It’s hosted in the EU.',
        ],
      },
      {
        h: 'What you get',
        list: [
          [
            'One team',
            'Product, design, software, AI and data under one roof. The people you talk to are the people who build.',
          ],
          ['A fixed price', 'You know the price and the timeline before the build starts.'],
          ['Software that lasts', 'Tested, monitored and documented, so it can grow with you.'],
          ['Ownership', 'The code, the data and the documentation belong to you.'],
        ],
      },
    ],
    faq: [
      [
        'Should we buy a ready-made tool instead?',
        'If one fits, yes. We check that first. Custom software is worth it when the tool would force you to change what makes you good.',
      ],
      [
        'Can you take over an existing application?',
        'Often, yes. We start by reviewing the code and the infrastructure, then tell you honestly whether to improve it or replace it.',
      ],
      [
        'Do you build mobile apps?',
        'Yes. We build web and mobile apps, and the systems behind them.',
      ],
      [
        'What do you need from us to start?',
        'A 30-minute call. Tell us where things are stuck, and we’ll say whether software, AI or neither is the fix.',
      ],
    ],
  },
  {
    path: '/fr/',
    other: '/',
    lang: 'fr',
    scene: 1,
    menu: 'Accueil',
    title: 'Agence IA à Paris : agents, automatisation, logiciels | MAZIX',
    description:
      'MAZIX est une agence IA à Paris. Nous concevons des agents IA, des automatisations et des logiciels sur mesure pour les entreprises qui veulent passer un cap.',
    h1: 'L’agence IA à Paris qui construit ce qui vous fait passer un cap',
    intro:
      'MAZIX aide les entreprises à entrer dans l’ère de l’IA. Nous trouvons ce qui vous ralentit, puis nous concevons et construisons les agents, les automatisations et les logiciels qui règlent le problème.',
    sections: [
      {
        h: 'Ce que nous construisons',
        list: [
          [
            'Agents IA',
            'Des assistants qui lisent, préparent et agissent dans vos outils, avec une personne aux commandes.',
          ],
          [
            'Automatisation',
            'Moins de ressaisie, de relances et de copier-coller entre vos logiciels.',
          ],
          [
            'Logiciels sur mesure',
            'Des applications web et mobiles pensées autour de votre façon de travailler.',
          ],
          [
            'Stratégie IA',
            'Où l’IA vous apporte vraiment quelque chose, dans quel ordre, et avec quel budget.',
          ],
          [
            'Données et infrastructure',
            'Des bases solides, avec la confidentialité et le RGPD prévus dès le départ.',
          ],
        ],
      },
      {
        h: 'Pour qui',
        p: [
          'Une entreprise qui tourne encore avec du papier et des tableurs, une marque en ligne qui grandit trop vite pour ses outils, une start-up qui lance son produit : le point commun, c’est l’envie de passer au niveau supérieur.',
          'Vous n’avez pas besoin d’une équipe technique. Nous parlons d’abord de votre activité, ensuite de technologie.',
        ],
      },
      {
        h: 'Comment ça se passe',
        list: [
          [
            'Un appel de 30 minutes',
            'Vous nous dites où ça coince. Nous vous disons franchement si la solution est l’IA, un logiciel, ou ni l’un ni l’autre.',
          ],
          [
            'Blueprint, 2 à 4 semaines',
            'Un diagnostic à prix fixe : vos opérations, vos données, une architecture, une feuille de route et un devis ferme. Il est à vous, quel que soit celui qui construit.',
          ],
          [
            'Build, de quelques semaines à quelques mois',
            'Nous construisons ce qui a été défini, avec un prix et un calendrier fixés à l’avance.',
          ],
        ],
      },
      {
        h: 'Un exemple : Identity World',
        p: [
          'Cette société suédoise de développement personnel et organisationnel avait sa propre méthode de coaching, gérée à la main dans des documents et des tableurs. Nous en avons fait une plateforme multilingue, de la préparation au suivi, avec des espaces pour les participants, les coachs et les administrateurs. Elle est hébergée dans l’Union européenne.',
        ],
      },
    ],
    faq: [
      [
        'Travaillez-vous seulement à Paris ?',
        'Non. Nous sommes basés à Paris et nous travaillons à distance avec des entreprises dans toute l’Europe.',
      ],
      [
        'Combien coûte un projet d’IA ?',
        'Cela dépend de ce qu’il faut construire. Réservez un appel, décrivez votre besoin et demandez votre devis.',
      ],
      [
        'Faut-il déjà avoir des données propres ?',
        'Non. Nous partons de ce que vous avez, et le diagnostic dit ce qu’il faut remettre en ordre.',
      ],
      ['À qui appartient le résultat ?', 'À vous : le code, les données et la documentation.'],
    ],
  },
  {
    path: '/fr/agents-ia/',
    other: '/ai-agents/',
    lang: 'fr',
    scene: 2,
    menu: 'Agents IA',
    title: 'Création d’agents IA sur mesure pour entreprises | MAZIX',
    description:
      'Nous créons des agents IA sur mesure qui font un vrai travail dans votre entreprise : répondre, trier, préparer, relancer, dans les outils que vous utilisez déjà.',
    h1: 'Des agents IA sur mesure qui soulagent vraiment vos équipes',
    intro:
      'Un agent IA lit ce qui arrive, décide quoi en faire et le fait dans vos propres outils. Nous concevons et construisons des agents pour les entreprises qui veulent un résultat au quotidien, pas une démo de plus.',
    sections: [
      {
        h: 'Ce qu’un agent IA peut faire pour vous',
        p: [
          'Le meilleur premier agent est rarement le plus ambitieux. Il prend en charge une tâche répétée chaque jour, suit des règles que vous pouvez écrire, et passe la main à une personne quand il a un doute.',
        ],
        list: [
          [
            'Demandes clients',
            'Lire chaque message, retrouver la commande ou le dossier, et préparer une réponse à valider.',
          ],
          [
            'Devis et propositions',
            'Transformer un appel ou un e-mail en premier devis, avec vos prix et vos conditions.',
          ],
          [
            'Documents',
            'Extraire les bonnes informations des factures, contrats et formulaires, les vérifier et les saisir.',
          ],
          [
            'Questions internes',
            'Répondre à vos équipes à partir de vos documents, en citant la source.',
          ],
          ['Relances', 'Repérer ce qui est en retard, manquant ou impayé, et relancer à temps.'],
        ],
      },
      {
        h: 'Pourquoi tant d’agents restent au stade de la démo',
        p: [
          'Une démo n’a besoin de marcher qu’une fois. Un agent en entreprise doit s’en sortir avec un scan illisible, un e-mail incomplet et un client qui change d’avis.',
          'Nous testons donc chaque agent sur de vrais cas de votre activité avant sa mise en service. Nous décidons avec vous de ce qu’il peut faire seul et de ce qui demande une validation. Et nous gardons une trace de ses actions, pour que vous sachiez toujours pourquoi il a fait un choix.',
        ],
      },
      {
        h: 'Comment nous construisons votre agent',
        list: [
          [
            'Blueprint, 2 à 4 semaines',
            'Nous étudions la tâche, les données et les outils. Vous recevez une conception, une feuille de route et un devis ferme.',
          ],
          [
            'Build, de quelques semaines à quelques mois',
            'Nous connectons l’agent à vos outils, le testons sur des cas réels et le mettons au travail avec vos équipes.',
          ],
          [
            'Après le lancement',
            'Le code, les données et la documentation sont à vous. Nous pouvons assurer la maintenance, ou vous laisser les commandes.',
          ],
        ],
      },
    ],
    faq: [
      [
        'Quelle différence entre un chatbot et un agent IA ?',
        'Un chatbot répond à des questions. Un agent agit aussi : il cherche, remplit, prépare des documents et mène une tâche jusqu’au bout, dans les limites que vous fixez.',
      ],
      [
        'Est-ce compatible avec nos logiciels ?',
        'Le plus souvent, oui. La plupart des outils professionnels permettent une connexion. Nous le vérifions pendant le Blueprint, avant tout engagement sur le développement.',
      ],
      [
        'Nos données sont-elles protégées ?',
        'Nous prévoyons la confidentialité, les droits d’accès et l’hébergement dès le premier jour. L’hébergement peut se faire dans l’Union européenne.',
      ],
      [
        'Combien coûte un agent IA ?',
        'Cela dépend de la tâche et des outils à connecter. Réservez un appel, décrivez le travail et demandez votre devis.',
      ],
    ],
  },
  {
    path: '/fr/automatisation-ia/',
    other: '/ai-automation/',
    lang: 'fr',
    scene: 3,
    menu: 'Automatisation IA',
    title: 'Automatisation IA des processus d’entreprise | MAZIX, Paris',
    description:
      'Fini la ressaisie, les relances à la main et le copier-coller entre logiciels. Nous automatisons vos processus avec des outils que vos équipes utilisent vraiment.',
    h1: 'L’automatisation IA pour tout ce qu’on ne devrait plus faire à la main',
    intro:
      'La même information saisie trois fois, une validation qui attend dans une boîte mail, un rapport refait chaque vendredi. Nous repérons ces étapes, nous les automatisons, et vos équipes gardent la main sur les décisions.',
    sections: [
      {
        h: 'Par quoi commencer',
        p: [
          'Cherchez un travail fréquent, régulier, et qui pose problème quand il prend du retard. Voici les points de départ les plus courants.',
        ],
        list: [
          [
            'Commandes et réservations',
            'D’un appel, d’un formulaire ou d’un e-mail à une fiche propre, avec une confirmation envoyée.',
          ],
          [
            'Factures et paiements',
            'Préparer, vérifier, envoyer et relancer, sans ressaisir un chiffre.',
          ],
          [
            'Accueil des clients et des salariés',
            'Réunir les documents, créer les accès et dire à chacun la suite.',
          ],
          [
            'Planning et terrain',
            'Interventions, photos et signatures sur téléphone, visibles tout de suite au bureau.',
          ],
          ['Rapports', 'Des chiffres qui se mettent à jour seuls, à partir de vos outils.'],
        ],
      },
      {
        h: 'Automatisation, IA, ou aucune des deux ?',
        p: [
          'Tout n’a pas besoin d’IA. Quand les règles sont claires, un logiciel classique coûte moins cher et inspire plus confiance. L’IA est utile quand l’information arrive en désordre : texte libre, scans, notes vocales, documents tous différents.',
          'Parfois, la bonne réponse est de supprimer l’étape. Nous vous le dirons, même si cela nous fait moins de travail.',
        ],
      },
      {
        h: 'Notre façon de travailler',
        list: [
          [
            'Trouver le blocage',
            'Nous suivons le travail tel qu’il se fait vraiment, y compris dans les tableurs dont personne ne parle.',
          ],
          [
            'Simplifier d’abord',
            'Automatiser un mauvais processus ne fait qu’accélérer les erreurs.',
          ],
          [
            'Garder l’humain aux commandes',
            'Vos équipes valident ce qui compte et peuvent toujours intervenir.',
          ],
          [
            'Mesurer',
            'Nous choisissons un chiffre avant de commencer, comme les heures, les délais ou les erreurs, et nous vérifions qu’il bouge.',
          ],
        ],
      },
    ],
    faq: [
      [
        'Faut-il remplacer nos outils actuels ?',
        'Souvent, non. Nous connectons ceux qui fonctionnent et ne remplaçons que ce qui vous freine.',
      ],
      [
        'Nous travaillons encore sur papier. Est-ce trop tôt ?',
        'Non, c’est même un bon point de départ, car les gains se voient vite. Nous commençons par un seul processus.',
      ],
      [
        'Combien de temps dure un projet ?',
        'Le Blueprint dure 2 à 4 semaines. Le développement prend de quelques semaines à quelques mois. Le prix et le calendrier sont fixés avant de démarrer.',
      ],
      [
        'Travaillez-vous hors de Paris ?',
        'Oui, à distance, avec des entreprises partout en France et en Europe.',
      ],
    ],
  },
  {
    path: '/fr/logiciel-sur-mesure/',
    other: '/custom-software/',
    lang: 'fr',
    scene: 0,
    menu: 'Logiciel sur mesure',
    title: 'Développement de logiciel sur mesure à Paris | MAZIX',
    description:
      'Applications web, mobiles et plateformes internes conçues autour de votre façon de travailler, avec de l’IA là où elle est utile. Prix fixé avant le développement.',
    h1: 'Un logiciel sur mesure, pensé pour votre façon de travailler',
    intro:
      'Quand aucun produit du marché ne convient, ce sont vos équipes qui s’adaptent au logiciel. Nous faisons l’inverse : des applications web, mobiles et des plateformes internes construites autour de votre métier.',
    sections: [
      {
        h: 'Quand le sur-mesure se justifie',
        list: [
          [
            'Votre méthode est votre force',
            'Vous travaillez à votre manière, et un outil standard l’effacerait.',
          ],
          [
            'Vous payez cinq outils et gardez un tableur',
            'Un seul système peut remplacer l’ensemble, et les copier-coller qui vont avec.',
          ],
          [
            'Vous voulez vendre votre savoir-faire',
            'Faites de votre expertise un produit que vos clients utilisent sans vous.',
          ],
          [
            'Vous lancez quelque chose de nouveau',
            'Passez de l’idée à une première version utilisable par de vraies personnes.',
          ],
        ],
      },
      {
        h: 'Un exemple : Identity World',
        p: [
          'Identity World, une société suédoise de développement personnel et organisationnel, avait sa propre méthode de coaching. Elle vivait dans des documents et des tableurs, et chaque programme était géré à la main.',
          'Nous avons commencé par un Blueprint : le fonctionnement du processus, ce qu’il fallait numériser, un cahier des charges et une feuille de route avec un devis fixe. Puis nous avons construit une plateforme multilingue qui couvre la préparation, la journée de coaching et le suivi. Elle est hébergée dans l’Union européenne.',
        ],
      },
      {
        h: 'Ce que vous obtenez',
        list: [
          [
            'Une seule équipe',
            'Produit, design, logiciel, IA et données. Les personnes à qui vous parlez sont celles qui construisent.',
          ],
          [
            'Un prix fixe',
            'Vous connaissez le prix et le calendrier avant le début du développement.',
          ],
          ['Un logiciel qui dure', 'Testé, surveillé et documenté, pour grandir avec vous.'],
          ['La propriété', 'Le code, les données et la documentation vous appartiennent.'],
        ],
      },
    ],
    faq: [
      [
        'Vaut-il mieux acheter un logiciel existant ?',
        'S’il y en a un qui convient, oui, et nous commençons par le vérifier. Le sur-mesure se justifie quand l’outil vous obligerait à changer ce qui fait votre force.',
      ],
      [
        'Pouvez-vous reprendre une application existante ?',
        'Souvent, oui. Nous examinons d’abord le code et l’infrastructure, puis nous vous disons s’il faut l’améliorer ou la remplacer.',
      ],
      [
        'Faites-vous des applications mobiles ?',
        'Oui, des applications web et mobiles, ainsi que les systèmes qui les font tourner.',
      ],
      [
        'De quoi avez-vous besoin pour commencer ?',
        'D’un appel de 30 minutes. Dites-nous où ça coince, et nous vous dirons si la solution est un logiciel, l’IA, ou ni l’un ni l’autre.',
      ],
    ],
  },
];

export const HOME = {
  title: 'MAZIX | AI Engineering Studio in Paris: Agents & Software',
  description:
    'MAZIX is an AI engineering studio in Paris. We design and build AI agents, automation and custom software for companies ready for their next level.',
};
