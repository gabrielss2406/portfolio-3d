import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';

export function Contact() {
  const none = !profile.email && !profile.linkedin;
  return (
    <div className="contact">
      {profile.email && (
        <a className="cta" href={'mailto:' + profile.email}>
          {profile.email} <ArrowIcon />
        </a>
      )}
      {profile.linkedin && (
        <a className="cta" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowIcon />
        </a>
      )}
      {none && <p className="soon">Contatos ainda não configurados.</p>}
    </div>
  );
}

export function Resume() {
  return profile.resume ? (
    <a className="cta" href={profile.resume}>
      Baixar currículo <ArrowIcon />
    </a>
  ) : (
    <p className="soon">Currículo ainda não adicionado.</p>
  );
}
