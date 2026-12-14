// Informations générales et textes des pages « À propos » et contact.
// Modifie ce fichier pour mettre à jour ton profil, tes expertises ou tes coordonnées.
import ux from '../assets/competences/competences-1.jpg';
import ui from '../assets/competences/competences-2.jpg';
import audit from '../assets/competences/competences-3.jpg';

export const site = {
  name: 'Grégoire Dierendonck',
  role: 'UI/UX designer',
  city: 'Lille',
  url: 'https://www.gregoiredierendonck.fr',
  email: 'bonjour@gregoiredierendonck.fr',
  phone: '06 11 70 39 58',
  phoneHref: '+33611703958',
  cv: '/gregoiredierendonck-cv.pdf',
  description:
    'Grégoire Dierendonck, UI/UX designer à Lille : étude de l’expérience utilisateur et conception d’interfaces performantes.',
};

export const accueil = {
  pitch:
    'J’étudie le comportement de vos utilisateurs, puis je conçois des interfaces qui les aident à aller au bout de ce qu’ils sont venus faire.',
};

// Les trois expertises (ancienne page « Compétences »)
export const expertises = [
  {
    id: 'ux',
    name: 'Étude de l’expérience utilisateur',
    short: 'Analyses, tests A/B, organisation des contenus et sitemaps.',
    image: ux,
    alt: 'Personas et user stories affichés au mur',
    blocks: [
      {
        title: 'Vous aider à comprendre vos utilisateurs pour mieux convertir',
        text: [
          'Afin de connaître précisément la nature, les besoins, les attentes et les comportements de vos utilisateurs, j’effectue sur vos solutions, par le biais d’outils externes (solutions sur mesure, Google Analytics, AB Tasty, Clicktale, Kissmetrics…), un ensemble d’analyses permettant de déceler les points de satisfaction et de friction rencontrés par des profils distincts d’utilisateurs.',
          'Pour chacun de ces points, je réalise un ensemble de tests A/B permettant de proposer des solutions alternatives, en mesurant précisément leur efficacité ainsi que les impacts collatéraux qu’elles pourraient engendrer.',
        ],
      },
      {
        title: 'Organiser vos contenus et agencer votre message pour clarifier votre offre',
        text: [
          'Grâce à ma connaissance approfondie du web et du comportement des utilisateurs, je vous guide et vous conseille dans l’organisation de vos contenus et dans la présentation de votre message. De l’établissement de sitemaps à la manière d’évoluer entre les différentes sections de votre site, de nombreux moyens sont envisagés pour mieux guider vos utilisateurs.',
        ],
        caseStudy: 'laredoute',
      },
    ],
  },
  {
    id: 'ui',
    name: 'Conception d’interfaces performantes',
    short: 'Wireframes, prototypes et composants d’interface sur mesure.',
    image: ui,
    alt: 'Wireframes dessinés sur papier',
    blocks: [
      {
        title: 'Concevoir des interfaces plus efficaces et mieux adaptées à vos utilisateurs',
        text: [
          'En mettant à profit mes connaissances techniques, ma culture et mon goût de l’interface web, j’étudie la meilleure manière d’agencer vos fonctionnalités grâce à des wireframes papier ou interactifs. Ces wireframes, qui prennent en compte les versions desktop, tablette et mobile de votre site, permettent d’étudier l’organisation de vos pages sans être perturbé par l’esthétique, travaillée dans un second temps.',
        ],
        caseStudy: 'laredoute',
      },
      {
        title: 'Expérimenter des composants d’interface sur mesure, faciles d’accès et adaptés à votre besoin',
        text: [
          'Parce que parfois aucune solution connue n’est adaptée à votre besoin, il peut être efficace de consacrer du temps à la conception d’un composant d’interface accessible et compréhensible pour vos utilisateurs. Je conçois, prototype et teste ces composants sur papier, directement en HTML, CSS et JavaScript, ou avec des outils de prototypage.',
        ],
      },
    ],
  },
  {
    id: 'audit',
    name: 'Conseil et audits',
    short: 'Audits ergonomiques et accompagnement dans l’optimisation continue.',
    image: audit,
    alt: 'Extrait d’un audit de l’expérience utilisateur',
    blocks: [
      {
        title: 'Analyser vos solutions et vous guider vers des méthodes plus rentables',
        text: [
          'Vous souhaitez améliorer votre site, convertir davantage ou résoudre un problème ciblé ? Je réalise une analyse approfondie de votre solution, basée sur une grille de critères de bonnes pratiques. Compréhensible par tous, elle présente les forces et les faiblesses du site, les optimisations à mener en priorité et des solutions concrètes à mettre en œuvre.',
        ],
        caseStudy: 'delcourt',
      },
      {
        title: 'Suivre vos évolutions et vous accompagner dans votre démarche d’optimisation continue',
        text: [
          'Je suis l’évolution des améliorations apportées à votre solution et vous guide dans son optimisation continue, en vous apportant de nouvelles pistes de tests à mener ou d’analyses à réaliser.',
        ],
      },
    ],
  },
];

// Ancienne page « Profil »
export const profil = [
  {
    title: 'Une passion dévorante pour le web',
    text: 'Je voue depuis toujours une grande passion pour le web, domaine dans lequel j’évolue avec ferveur à des postes divers : en agence, chez l’annonceur et en tant qu’indépendant.',
  },
  {
    title: 'Un intérêt constant pour l’expérience utilisateur',
    text: 'Passionné d’étude des comportements, d’ergonomie, d’accessibilité et de design d’interface, je pense mon métier en plaçant l’utilisateur au cœur même de la conception.',
  },
  {
    title: 'Une expertise technique approfondie',
    text: 'J’ai développé une expertise des techniques HTML, CSS et JavaScript. Ces connaissances me permettent chaque jour de concevoir des solutions plus modernes et évolutives.',
  },
  {
    title: 'Le goût du travail en équipe et du management',
    text: 'Toujours motivé par les projets auxquels je participe, j’ai le goût et les capacités pour échanger, partager et organiser le travail en équipe.',
  },
  {
    title: 'Un besoin de découverte et d’évolution',
    text: 'J’ai soif de nouvelles découvertes et n’envisage pas mon avenir sans l’enrichir d’expériences nouvelles et de nouveaux défis.',
  },
  {
    title: 'Un profil sociable, dynamique et motivé',
    text: 'J’ai un goût prononcé pour les échanges humains, et je transmets au quotidien mon dynamisme et ma motivation.',
  },
];
