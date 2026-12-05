import {useMediaQuery} from '../../state/useMediaQuery';
import {Terminal} from '../terminal/Terminal';
import {LinuxDesktop} from './LinuxDesktop';
import {PhoneOS} from './PhoneOS';

type Props = {
  /** Mounted on the 3D monitor (always a large screen). */
  embedded: boolean;
  terminal: React.ComponentProps<typeof Terminal>;
};

/** The main monitor's system: Linux on large screens, a phone on small ones. */
export function ProjectsOS({embedded, terminal}: Props) {
  const wide = useMediaQuery('(min-width: 900px)');
  return embedded || wide ? <LinuxDesktop terminal={terminal} framed={!embedded} /> : <PhoneOS />;
}
