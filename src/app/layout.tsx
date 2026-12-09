import type {Metadata} from 'next';
import {Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono} from 'next/font/google';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hud.css';
import './styles/hotspots.css';
import './styles/panel.css';
import './styles/dialogs.css';
import './styles/os.css';
import './styles/ambient.css';
import './styles/speaker.css';
import './styles/content.css';
import './styles/resume.css';
import './styles/classic.css';
import './styles/responsive.css';

const display = Bricolage_Grotesque({subsets: ['latin'], variable: '--display', display: 'swap'});
const body = Instrument_Sans({subsets: ['latin'], variable: '--body', display: 'swap'});
const mono = JetBrains_Mono({subsets: ['latin'], variable: '--mono', display: 'swap'});

const SITE = 'https://gabrielsiqueira.dev.br';
const TITLE = 'Gabriel Siqueira | Engenheiro de Software Fullstack';
const DESCRIPTION =
  'Portfólio de Gabriel Siqueira, engenheiro de software fullstack (Node.js, TypeScript, Python, arquitetura de sistemas). Explore o escritório virtual em 3D e conheça os projetos.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {canonical: '/'},
  openGraph: {type: 'website', url: SITE, siteName: 'Gabriel Siqueira', title: TITLE, description: DESCRIPTION, locale: 'pt_BR'},
  twitter: {card: 'summary', title: TITLE, description: DESCRIPTION},
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
