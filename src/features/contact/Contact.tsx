'use client';
import {useState, type MouseEvent} from 'react';
import {profile} from '../../content/profile';
import {ArrowIcon, CONTACT_ICONS, type ContactIconName} from '../../components/icons';

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const initials = profile.name
  .split(' ')
  .filter(Boolean)
  .map((w, i, all) => (i === 0 || i === all.length - 1 ? w[0] : ''))
  .join('');

type Entry = {icon: ContactIconName; label: string; text: string; href?: string};

const entries = (): Entry[] => {
  const list: Entry[] = [];
  if (profile.email) list.push({icon: 'mail', label: 'E-mail', text: profile.email, href: `mailto:${profile.email}`});
  if (profile.linkedin) list.push({icon: 'linkedin', label: 'LinkedIn', text: bare(profile.linkedin), href: profile.linkedin});
  if (profile.github) list.push({icon: 'github', label: 'GitHub', text: bare(profile.github), href: profile.github});
  if (profile.website) list.push({icon: 'site', label: 'Site', text: bare(profile.website), href: profile.website});
  if (profile.location) list.push({icon: 'pin', label: 'Cidade', text: profile.location});
  return list;
};

const vcard = () =>
  [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    profile.email && `EMAIL:${profile.email}`,
    profile.website && `URL:${profile.website}`,
    profile.github && `URL:${profile.github}`,
    profile.linkedin && `URL:${profile.linkedin}`,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\r\n');

function saveContact() {
  const url = URL.createObjectURL(new Blob([vcard()], {type: 'text/vcard'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, '-').toLowerCase()}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

/** A business card: dark front with the name and role, paper back with the contacts. Click (or the button) turns it over. */
export function Contact() {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const list = entries();
  if (!list.length) return <p className="soon">Contatos ainda não configurados.</p>;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard blocked: the address is on the card and is a mailto link
    }
  };
  const keep = (e: MouseEvent) => e.stopPropagation();

  return (
    <div className="contact">
      <div className="bizcard" data-flipped={flipped || undefined} onClick={() => setFlipped(f => !f)}>
        <div className="bizcard-inner">
          <div className="face face-front" inert={flipped}>
            <span className="monogram">{initials}</span>
            <div>
              <p className="bc-name">{profile.name}</p>
              <p className="bc-role">{profile.role}</p>
            </div>
            <p className="bc-foot">{profile.location}</p>
          </div>
          <div className="face face-back" inert={!flipped}>
            <ul>
              {list.map(e => {
                const Icon = CONTACT_ICONS[e.icon];
                return (
                  <li key={e.label}>
                    <span className="bc-icon">
                      <Icon />
                    </span>
                    {e.href ? (
                      <a href={e.href} target={e.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" onClick={keep}>
                        {e.text}
                      </a>
                    ) : (
                      <span>{e.text}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="bc-actions">
        <button className="btn" onClick={() => setFlipped(f => !f)} aria-pressed={flipped}>
          {flipped ? 'Ver frente' : 'Virar cartão'}
        </button>
        {profile.email && (
          <button className="btn" onClick={copyEmail}>
            {copied ? 'Copiado!' : 'Copiar e-mail'}
          </button>
        )}
        <button className="btn" onClick={saveContact}>
          Salvar contato
        </button>
      </div>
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
