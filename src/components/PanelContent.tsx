import type {PanelAction} from '../domain/types';
import {ProjectsOS} from '../features/os/ProjectsOS';
import Github from '../features/github/Github';
import {Contact, Resume} from '../features/contact/Contact';
import {Terminal} from '../features/terminal/Terminal';
import {About, Education, Experience} from '../features/profile/Profile';
import {ResumePaper} from '../features/profile/ResumePaper';

export type ContentProps = {
  terminal: React.ComponentProps<typeof Terminal>;
};

/** Body of every dialog except the rack servers. Professional content is shared with classic mode. */
export function PanelContent({action, embedded = false, terminal}: ContentProps & {action: PanelAction; embedded?: boolean}) {
  switch (action) {
    case 'content.projects':
      return <ProjectsOS embedded={embedded} terminal={terminal} />;
    case 'content.experience':
      return <Experience />;
    case 'content.github':
      return <Github />;
    case 'content.about':
      return <About />;
    case 'content.education':
      return <Education />;
    case 'content.contact':
      return <Contact />;
    case 'content.resume':
      return (
        <>
          <ResumePaper />
          <Resume />
        </>
      );
    case 'content.terminal':
      return <Terminal {...terminal} />;
    default:
      return null;
  }
}
