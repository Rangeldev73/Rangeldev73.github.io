// Personal data and long texts that are not projects.
// Changed something (semester, language, link)? Edit it here and the whole page updates.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import profilePhoto from '../assets/profile.jpg';

// For texts that exist in both languages.
type Localized = Record<Lang, string>;

export const profile = {
  name: 'Joaquim Rangel',
  location: 'Palmas, Brazil',
  email: 'joaquimrangel.dev@gmail.com',
  github: 'https://github.com/Rangeldev73',
  linkedin: 'https://www.linkedin.com/in/joaquim-rangel-b03877429/',
  // Optimized by Astro at build time. Set to null to show the initials instead.
  photo: profilePhoto as ImageMetadata | null,
  // Resume PDFs in public/ (e.g. '/resume-en.pdf'). While null, the button is hidden.
  resume: {
    en: '/joaquim-rangel-resume-en.pdf',
    pt: '/joaquim-rangel-curriculo-pt.pdf',
  } as Record<Lang, string | null>,
};

export const about: Record<Lang, string[]> = {
  en: [
    'Computer Science student at the Federal University of Tocantins (UFT), in Palmas, Brazil. I build backend systems in Java and Spring Boot, and I like the problems that break in production: concurrency, messaging, eventual consistency and resilience between services.',
    'Each project I build closes a gap left by the previous one, from a single service with optimistic locking to a cloud-native platform with service discovery, Transactional Outbox and distributed tracing.',
  ],
  pt: [
    'Estudante de Ciência da Computação na Universidade Federal do Tocantins (UFT), em Palmas. Construo sistemas backend em Java e Spring Boot e gosto dos problemas que quebram em produção: concorrência, mensageria, consistência eventual e resiliência entre serviços.',
    'Cada projeto que faço fecha uma lacuna do anterior, desde um serviço único com lock otimista até uma plataforma cloud-native com service discovery, Transactional Outbox e rastreamento distribuído.',
  ],
};

export const skills = {
  main: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Maven', 'PostgreSQL', 'RabbitMQ', 'Kafka', 'Redis', 'Docker'],
  also: ['Python', 'C', 'TypeScript', 'React', 'Vite', 'Tailwind', 'MySQL', 'SQLite', 'Django', 'Linux', 'Git'],
  tools: [
    'JWT',
    'Spring Cloud (Eureka, Gateway, Config Server, Bus)',
    'Resilience4j',
    'Flyway',
    'Micrometer Tracing + Zipkin',
    'JUnit 5',
    'Mockito',
    'Testcontainers',
    'Prometheus + Grafana',
    'k6',
    'GitHub Actions',
    'Docker Compose',
    'Railway',
    'Vercel',
  ],
};

export interface EducationItem {
  title: Localized;
  place: string;
  period: Localized;
  detail?: Localized;
}

export const education: EducationItem[] = [
  {
    title: { en: 'B.Sc. in Computer Science', pt: 'Bacharelado em Ciência da Computação' },
    place: 'Universidade Federal do Tocantins (UFT)',
    period: { en: 'Expected graduation: Nov 2029', pt: 'Formatura prevista: nov/2029' },
    detail: { en: 'Currently in the 3rd semester', pt: 'Cursando o 3º período' },
  },
];

export const spokenLanguages: Record<Lang, string[]> = {
  en: ['Portuguese (native)', 'English (advanced)', 'Spanish (intermediate)'],
  pt: ['Português (nativo)', 'Inglês (avançado)', 'Espanhol (intermediário)'],
};
