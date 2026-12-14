// Tous les textes du site. Ils reprennent le CV Figma « CV-2026 ».
// Modifie ce fichier pour mettre à jour ton poste, tes compétences ou ton parcours.

export const site = {
  name: 'Grégoire Dierendonck',
  role: 'Lead UX / UI designer',
  city: 'Lille, France',
  url: 'https://www.gregoiredierendonck.fr',
  email: 'bonjour@gregoiredierendonck.fr',
  phone: '06 11 70 39 58',
  phoneHref: '+33611703958',
  // Adresse complète du profil, par ex. https://www.linkedin.com/in/ton-identifiant/
  // Tant que ce champ est vide, le lien LinkedIn n'apparaît pas sur le site.
  linkedin: '',
  cv: '/gregoiredierendonck-cv.pdf',
  description:
    'Grégoire Dierendonck, Lead UX / UI designer à Lille : UX research, UX design, direction artistique et management d’équipes design.',
  // Passer à true pour réafficher les études de cas (src/content/projets/).
  showProjects: false,
};

// Accroche affichée sous le titre, en haut de page.
export const pitch =
  'J’étudie le comportement des utilisateurs depuis plus de 10 ans pour concevoir des solutions digitales au plus proche de leurs attentes.';

export const about = [
  'Depuis plus de 10 ans, j’étudie le comportement des utilisateurs sur des solutions digitales et mets en pratique ma connaissance approfondie du domaine et des tendances actuelles afin de leur proposer des solutions modernes au plus proche de leurs attentes et de leurs besoins.',
  'Empathique et profondément attaché aux échanges humains, je manage, forme et accompagne les équipes avec qui je travaille dans un objectif d’évolution constante et de responsabilisation au quotidien.',
];

export const competences = [
  { title: 'UX Research', detail: 'méthodologie, facilitation, analyse…' },
  { title: 'UX Design', detail: 'conception d’interfaces, parcours utilisateurs, workflow…' },
  { title: 'Direction artistique & UI design' },
  { title: 'Relationnel client' },
  { title: 'Management d’équipe' },
  { title: 'Formateur professionnel et étudiant', detail: 'UX, UI, design' },
];

export const personnalite = [
  'Attaché aux relations humaines, empathique et aimant l’échange',
  'Passionné, en constante évolution personnelle',
  'Convaincu mais amoureux du challenge',
];

export const formations = [
  {
    school: 'EPSAA',
    detail: 'École public supérieur d’arts appliqués de la Mairie de Paris',
    place: 'Paris',
    diploma: 'Diplôme de concepteur graphique',
  },
  {
    school: 'Saint-Luc',
    place: 'Tournai, Belgique',
    diploma: 'Bac STI option Illustration',
  },
];

// Parcours, du plus récent au plus ancien.
// `start`/`end` : années affichées dans la frise. Sans dates, l'expérience
// apparaît comme une activité menée en parallèle (puce sur la frise).
export const experiences: {
  title: string;
  titleNote?: string;
  company: string;
  place: string;
  start?: string;
  end?: string;
  note?: string;
  tasks?: string[];
}[] = [
  {
    title: 'Lead UX/UI designer & researcher',
    company: 'Wexperience',
    place: 'Lille, France',
    start: '2016',
    end: '2026',
    tasks: [
      'Participation aux décisions stratégiques de l’entreprise (stratégie de développement, politique commerciale et de communication, organisation des équipes de production…)',
      'Management et formation des équipes UX research, UX design et UI design (6 personnes), gestion des équipes externes (freelance, régie)',
      'Design des méthodologies, préparation, modération et analyse d’études centrées utilisateurs qualitatives (tests utilisateurs, focus group, ateliers de co-conception, tri de cartes…) et quantitatives',
      'Conception poussée d’interfaces et de solutions',
      'Gestion de projet et accompagnement clients',
      'Chiffrage, préparation et défense d’appels d’offres',
    ],
  },
  {
    title: 'Formateur UX design / research',
    company: 'Indépendant',
    place: 'Lille, France',
    note: 'Missions temporaires récurrentes',
    tasks: [
      'Formations professionnelles et étudiantes diverses (tests utilisateurs avancés, Figma avancé, ergonomie et accessibilité, direction artistique digitale, introduction à l’UX design…)',
    ],
  },
  { title: 'UX Designer', company: 'Dalt', place: 'Lille, France', start: '2014', end: '2016' },
  {
    title: 'DA digital / Front-end developer',
    company: 'vE&K',
    place: 'Düsseldorf, Allemagne',
    start: '2012',
    end: '2014',
  },
  { title: 'DA digital', company: 'Sanofi Aventis', place: 'Paris, France', start: '2011', end: '2012' },
  {
    title: 'Fondateur associé & DA digital',
    company: 'Le Fauteuil',
    place: 'Paris, France',
    start: '2009',
    end: '2011',
  },
  {
    title: 'DA print',
    titleNote: 'packaging',
    company: 'CRC',
    place: 'Paris, France',
    start: '2007',
    end: '2009',
  },
];
