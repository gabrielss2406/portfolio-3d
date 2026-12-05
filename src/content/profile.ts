import type {ServerKey} from '../domain/types';

export type Project = {
  name: string;
  description: string;
  url: string;
  /** Optional icon, e.g. '/images/projects/trembao.png'. Without it the UI falls back to a generic folder. */
  icon?: string;
};

export type Profile = {
  name: string;
  role: string;
  about: string;
  education: string;
  experience: string;
  /** Technologies grouped by the rack server that represents them. */
  stack: Record<ServerKey, string[]>;
  github: string;
  linkedin: string;
  email: string;
  resume: string;
  projects: Project[];
};

// Empty links/contacts are placeholders: the UI shows an explicit "not configured" state for them.
export const profile: Profile = {
  name: 'Gabriel Siqueira',
  role: 'Engenheiro de software',
  about:
    'Desenvolvo produtos digitais, sistemas backend e experiências full stack. Fora do código, gosto de academia, cultivar plantas, Stardew Valley e torcer pelo Botafogo.',
  education: 'Engenharia de Software — Inatel',
  experience: 'Desenvolvimento de sistemas web, mobile e desktop, arquitetura de software, integrações e infraestrutura.',
  stack: {
    front: ['TypeScript', 'React', 'Next.js'],
    back: ['Node.js', 'Python', 'TypeScript'],
    data: ['PostgreSQL', 'Redis'],
    infra: ['Docker'],
  },
  github: '',
  linkedin: '',
  email: '',
  resume: '',
  projects: [
    {name: 'TremBão', description: 'Cardápio digital e gestão de pedidos.', url: 'https://trembao.app/landing'},
    {name: 'PlugMusic', description: 'Gerenciamento de músicas em pendrives.', url: ''},
    {name: 'Heart Rate Collective Monitor', description: 'Monitoramento coletivo de frequência cardíaca.', url: ''},
  ],
};
