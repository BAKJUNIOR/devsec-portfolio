import type { L } from './core/i18n';
import type { IconName } from './shared/icons';

// All the page content lives here: edit this file to personalise the portfolio.
// Every text is written in French (fr) and English (en).

export const profile = {
  name: 'Bakayoko Junior',
  roles: [
    { fr: 'Web Designer', en: 'Web Designer' },
    { fr: 'Développeuse Web', en: 'Web Developer' },
    { fr: 'Développeuse Front-End', en: 'Front End Developer' },
    { fr: 'Designer d’applications', en: 'Apps Designer' },
    { fr: 'Développeuse d’applications', en: 'Apps Developer' },
  ] satisfies L[],
  videoUrl: 'https://www.youtube.com/embed/DWRcNpR6Kdc',
  years: 15,
  happyClients: 1234,
  projectsCompleted: 1234,
  address: { fr: '123 Street, New York, États-Unis', en: '123 Street, New York, USA' } satisfies L,
  phone: '+012 345 6789',
  email: 'info@example.com',
  socials: [
    { icon: 'facebook-f', label: 'Facebook', url: '' },
    { icon: 'twitter', label: 'Twitter', url: '' },
    { icon: 'linkedin-in', label: 'LinkedIn', url: '' },
    { icon: 'instagram', label: 'Instagram', url: '' },
  ] satisfies { icon: IconName; label: string; url: string }[],
};

export interface Skill { name: string; value: number; }
export const skills: Skill[] = [
  { name: 'HTML', value: 95 },
  { name: 'CSS', value: 85 },
  { name: 'PHP', value: 90 },
  { name: 'Javascript', value: 90 },
  { name: 'Angular', value: 95 },
  { name: 'Wordpress', value: 85 },
];

export interface TimelineItem { title: L; period: string; place: string; }
export const experience: TimelineItem[] = [
  { title: { fr: 'Designer UI', en: 'UI Designer' }, period: '2000 - 2045', place: 'Apex Software Inc' },
  { title: { fr: 'Product Designer', en: 'Product Designer' }, period: '2000 - 2045', place: 'Apex Software Inc' },
  { title: { fr: 'Web Designer', en: 'Web Designer' }, period: '2000 - 2045', place: 'Apex Software Inc' },
  { title: { fr: 'Designer d’applications', en: 'Apps Designer' }, period: '2000 - 2045', place: 'Apex Software Inc' },
];
export const education: TimelineItem[] = [
  { title: { fr: 'Formation design UI', en: 'UI Design Course' }, period: '2000 - 2045', place: 'Cambridge University' },
  { title: { fr: 'Développement iOS', en: 'iOS Development' }, period: '2000 - 2045', place: 'Cambridge University' },
  { title: { fr: 'Web design', en: 'Web Design' }, period: '2000 - 2045', place: 'Cambridge University' },
  { title: { fr: 'Design d’applications', en: 'Apps Design' }, period: '2000 - 2045', place: 'Cambridge University' },
];

export const services: { icon: IconName; title: L; tagline: L; price: string; text: L }[] = [
  {
    icon: 'palette',
    title: { fr: 'Design créatif', en: 'Creative Design' },
    tagline: { fr: 'Une identité qui marque', en: 'An identity that stands out' },
    price: '$199',
    text: {
      fr: 'Une identité visuelle forte et cohérente, pensée pour marquer les esprits.',
      en: 'A strong, consistent visual identity designed to make a lasting impression.',
    },
  },
  {
    icon: 'pen-line',
    title: { fr: 'Design graphique', en: 'Graphic Design' },
    tagline: { fr: 'Des visuels qui racontent', en: 'Visuals that tell your story' },
    price: '$199',
    text: {
      fr: 'Logos, illustrations et supports print ou web qui racontent votre histoire.',
      en: 'Logos, illustrations and print or web assets that tell your story.',
    },
  },
  {
    icon: 'code',
    title: { fr: 'Développement web', en: 'Web Design' },
    tagline: { fr: 'Rapide, sûr et responsive', en: 'Fast, secure and responsive' },
    price: '$199',
    text: {
      fr: 'Des sites rapides, responsives et sécurisés, construits avec des technologies modernes.',
      en: 'Fast, responsive and secure websites built with modern technologies.',
    },
  },
  {
    icon: 'layout-template',
    title: { fr: 'Design UI/UX', en: 'UI/UX Design' },
    tagline: { fr: 'Des interfaces qu’on aime', en: 'Interfaces people love' },
    price: '$199',
    text: {
      fr: 'Des interfaces claires et agréables, testées avec de vrais utilisateurs.',
      en: 'Clear, enjoyable interfaces, tested with real users.',
    },
  },
];

export type ProjectCategory = 'ui' | 'graphic';
export const projects: { image: string; category: ProjectCategory; link: string }[] = [
  { image: 'img/project-1.jpg', category: 'ui', link: '' },
  { image: 'img/project-2.jpg', category: 'graphic', link: '' },
  { image: 'img/project-3.jpg', category: 'ui', link: '' },
  { image: 'img/project-4.jpg', category: 'graphic', link: '' },
  { image: 'img/project-5.jpg', category: 'ui', link: '' },
  { image: 'img/project-6.jpg', category: 'graphic', link: '' },
];

export const team: { image: string; name: string; role: L }[] = [
  { image: 'img/team-1.jpg', name: 'Full Name', role: { fr: 'Designer', en: 'Designer' } },
  { image: 'img/team-2.jpg', name: 'Full Name', role: { fr: 'Développeuse', en: 'Developer' } },
  { image: 'img/team-3.jpg', name: 'Full Name', role: { fr: 'Cheffe de projet', en: 'Project Manager' } },
];

export const testimonials: { image: string; name: string; role: L; text: L }[] = [
  {
    image: 'img/testimonial-1.jpg',
    name: 'Client Name',
    role: { fr: 'Fondatrice de startup', en: 'Startup founder' },
    text: {
      fr: 'Un travail impeccable du début à la fin. Le site est rapide, magnifique, et nos ventes ont augmenté dès le premier mois.',
      en: 'Flawless work from start to finish. The site is fast, beautiful, and our sales went up in the very first month.',
    },
  },
  {
    image: 'img/testimonial-2.jpg',
    name: 'Client Name',
    role: { fr: 'Directeur marketing', en: 'Marketing director' },
    text: {
      fr: 'Très à l’écoute, réactive et toujours force de proposition. Je recommande sans hésiter pour tout projet web.',
      en: 'A great listener, responsive and always full of ideas. I recommend her without hesitation for any web project.',
    },
  },
  {
    image: 'img/testimonial-3.jpg',
    name: 'Client Name',
    role: { fr: 'Gérant de PME', en: 'Small business owner' },
    text: {
      fr: 'Elle a transformé une idée floue en une application claire et sécurisée. Les délais ont été parfaitement tenus.',
      en: 'She turned a vague idea into a clear, secure app. Every deadline was met perfectly.',
    },
  },
];
