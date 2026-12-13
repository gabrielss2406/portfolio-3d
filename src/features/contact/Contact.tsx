'use client';
import {useLayoutEffect, useRef, useState, type MouseEvent} from 'react';
import {profile} from '../../content/profile';
import {ArrowIcon, CONTACT_ICONS, type ContactIconName} from '../../components/icons';

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

type Entry = {icon: ContactIconName; label: string; text: string; href?: string};

const entries = (): Entry[] => {
  const list: Entry[] = [];
  if (profile.email) list.push({icon: 'mail', label: 'E-mail', text: profile.email, href: `mailto:${profile.email}`});
  if (profile.linkedin) list.push({icon: 'linkedin', label: 'LinkedIn', text: bare(profile.linkedin), href: profile.linkedin});
  if (profile.github) list.push({icon: 'github', label: 'GitHub', text: bare(profile.github), href: profile.github});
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

/** A business card: dark front with the name and role, terminal-style back with the contacts. Click (or the button) turns it over. */
export function Contact() {
  const [flipped, setFlipped] = useState(false);
  // Set after the first turn: the card rests on its front until then, so opening it plays no flip.
  const [turned, setTurned] = useState(false);
  const [copied, setCopied] = useState(false);
  const list = entries();
  const card = useRef<HTMLDivElement>(null);
  // The reader card settles in from the size the desk card had on screen (filling the viewport), so the camera flight hands over to it.
  useLayoutEffect(() => {
    const el = card.current;
    if (!el || !el.offsetWidth) return;
    const onDesk = Math.min(0.94 * innerWidth, 0.94 * innerHeight * (7 / 4));
    el.style.setProperty('--from-scale', String(Math.min(3, Math.max(1.1, onDesk / el.offsetWidth))));
  }, []);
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
  const flip = () => {
    setTurned(true);
    setFlipped(f => !f);
  };

  return (
    <div className="contact">
      <div className="bizcard" ref={card} data-flipped={flipped || undefined} data-turn={turned ? (flipped ? 'back' : 'front') : undefined} onClick={flip}>
        <div className="bizcard-tilt">
          <div className="bizcard-inner">
            <div className="face face-front" inert={flipped}>
              <span className="bc-prompt" aria-hidden>
                &gt;_
              </span>
              <span className="bc-kicker">Software Engineer</span>
              <svg className="bc-swoosh" aria-hidden viewBox="0 0 100 60" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="bc-fade" x1="1" x2="0" y1="0" y2="0">
                    <stop offset="0" stopColor="#7c3aed" />
                    <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="bc-swoosh-fill" d="M100 0 L72 42 Q64 54 48 54 L0 54 L0 60 L100 60Z" />
                <path className="bc-swoosh-line" d="M100 0 L72 42 Q64 54 48 54 L0 54" />
              </svg>
              <div className="bc-main">
                <p className="bc-name">
                  {profile.name}
                  <span>.</span>
                </p>
                <p className="bc-role">{profile.role}</p>
              </div>
              <p className="bc-foot">build · solve · evolve</p>
            </div>
            <div className="face face-back" inert={!flipped}>
              <div className="bc-bar">
                <span className="bc-dots" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                <span>contact.sh</span>
              </div>
              <p className="bc-cmd">
                <b>$</b> ./contact.sh
              </p>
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
              <p className="bc-cmd">
                <b>$</b> <span className="bc-cursor" aria-hidden />
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bc-actions">
        <button className="btn" onClick={flip} aria-pressed={flipped}>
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
    <a className="cta resume-download" href={profile.resume} download>
      Baixar currículo <ArrowIcon />
    </a>
  ) : (
    <p className="soon">Currículo ainda não adicionado.</p>
  );
}
