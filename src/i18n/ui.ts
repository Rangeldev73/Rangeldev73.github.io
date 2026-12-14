// Fixed interface texts in both languages.
// `as const` lets TypeScript know exactly which keys exist,
// so a typo like t('nav.projetcs') does not compile.

export const languages = {
  en: 'English',
  pt: 'Português',
} as const;

// Union type: the value can only be 'en' or 'pt'.
export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title': 'Joaquim Rangel · Backend Developer',
    'meta.description':
      'Portfolio of Joaquim Rangel, Computer Science student and backend developer focused on Java, Spring Boot and distributed systems.',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'hero.role': 'Backend Developer · Java & Spring Boot',
    'hero.tagline':
      'I build backend systems and like the problems that break in production: concurrency, messaging, eventual consistency and resilience between services.',
    'hero.open': 'Open to backend internship and junior roles',
    'hero.cta.projects': 'See projects',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.resume': 'Resume (PDF)',
    'about.title': 'About me',
    'projects.title': 'Featured projects',
    'projects.more': 'More projects',
    'projects.demo': 'Live demo',
    'projects.all': 'All repositories on GitHub',
    'skills.title': 'Skills',
    'skills.main': 'Main',
    'skills.also': 'Also work with',
    'skills.tools': 'Tools and practices',
    'education.title': 'Education',
    'education.languages': 'Languages',
    'contact.title': 'Contact',
    'contact.text':
      "I'm looking for a backend internship or junior developer role. The best way to reach me is by email or LinkedIn.",
    'contact.copy': 'Copy',
    'contact.copied': 'Copied!',
    'footer.built': 'Built with Astro and TypeScript.',
  },
  pt: {
    'meta.title': 'Joaquim Rangel · Desenvolvedor Backend',
    'meta.description':
      'Portfólio de Joaquim Rangel, estudante de Ciência da Computação e desenvolvedor backend com foco em Java, Spring Boot e sistemas distribuídos.',
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.skills': 'Tecnologias',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',
    'hero.role': 'Desenvolvedor Backend · Java & Spring Boot',
    'hero.tagline':
      'Construo sistemas backend e gosto dos problemas que quebram em produção: concorrência, mensageria, consistência eventual e resiliência entre serviços.',
    'hero.open': 'Aberto a vagas de estágio e júnior backend',
    'hero.cta.projects': 'Ver projetos',
    'hero.cta.contact': 'Entrar em contato',
    'hero.cta.resume': 'Currículo (PDF)',
    'about.title': 'Sobre mim',
    'projects.title': 'Projetos em destaque',
    'projects.more': 'Mais projetos',
    'projects.demo': 'Demo ao vivo',
    'projects.all': 'Todos os repositórios no GitHub',
    'skills.title': 'Tecnologias',
    'skills.main': 'Principais',
    'skills.also': 'Também trabalho com',
    'skills.tools': 'Ferramentas e práticas',
    'education.title': 'Formação',
    'education.languages': 'Idiomas',
    'contact.title': 'Contato',
    'contact.text':
      'Estou buscando uma vaga de estágio ou desenvolvedor júnior backend. A melhor forma de falar comigo é por e-mail ou LinkedIn.',
    'contact.copy': 'Copiar',
    'contact.copied': 'Copiado!',
    'footer.built': 'Feito com Astro e TypeScript.',
  },
} as const;

// Valid keys, taken from the English object.
export type UiKey = keyof (typeof ui)['en'];

// Returns a translation function for the page language.
// Usage: const t = useTranslations('pt'); t('nav.about') -> 'Sobre'
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key];
  };
}

// Home page path for each language.
export function homePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
