import {useId, useState, type KeyboardEvent} from 'react';
import {profile} from '../../content/profile';
import {aboutInterests, aboutTopics, favoriteGames} from '../../content/about';

const interestPaths = [
  'M12 21v-9m0 4C5 16 3 11 4 6c5 0 8 3 8 7m0-2c0-5 3-8 8-8 1 5-2 9-8 9M7 21h10',
  'M8 12h8M3 8v8m3-10v12M18 6v12m3-10v8M3 12h3m12 0h3',
  'M8 8h8c3 0 5 3 5 7 0 3-2 4-4 2l-2-2H9l-2 2c-2 2-4 1-4-2 0-4 2-7 5-7ZM7 10v4m-2-2h4m6-1h.01M18 13h.01',
];

/** Wait for the accordion to settle, then scroll only its modal body. */
export async function revealTopic(details: HTMLDetailsElement) {
  if (!details.open) return;
  const container = details.closest<HTMLElement>('.about-dialog .panel-body');
  if (!container) return;
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  const animations = details.parentElement?.getAnimations({subtree: true}) ?? [];
  await Promise.allSettled(animations.map(animation => animation.finished));
  if (!details.isConnected || !details.open || !details.getClientRects().length) return;
  const bounds = container.getBoundingClientRect();
  const tabs = container.querySelector('.about-switch')?.getBoundingClientRect();
  const top = Math.max(bounds.top, tabs?.bottom ?? bounds.top) + 12;
  const bottom = bounds.bottom - 16;
  const topic = details.getBoundingClientRect();
  let delta = 0;
  if (topic.top < top || topic.height > bottom - top) delta = topic.top - top;
  else if (topic.bottom > bottom) delta = topic.bottom - bottom;
  if (delta) container.scrollTo({
    top: container.scrollTop + delta,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

export function About() {
  const id = useId();
  const [tab, setTab] = useState(0);
  const [interest, setInterest] = useState(0);
  const selected = aboutInterests[interest];

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = 1 - tab;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 1;
    else return;
    event.preventDefault();
    setTab(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div className="about-profile">
      <div className="about-switch" role="tablist" aria-label="Conheça Gabriel">
        {['No trabalho', 'Fora do código'].map((label, index) => (
          <button key={label} id={`${id}-tab-${index}`} role="tab" aria-selected={tab === index}
            aria-controls={`${id}-panel-${index}`} tabIndex={tab === index ? 0 : -1}
            onClick={() => setTab(index)} onKeyDown={onTabKey}>{label}</button>
        ))}
      </div>
      <div id={`${id}-panel-0`} role="tabpanel" aria-labelledby={`${id}-tab-0`} hidden={tab !== 0} tabIndex={0}>
        <div className="about-intro">
          <h3>{profile.name}</h3>
          <p className="about-role">{profile.role}</p>
          <p>{profile.location}</p>
        </div>
        <div className="about-focus">
          <p className="about-lead">Backend e arquitetura.<br />Da decisão técnica à operação.</p>
          <p>Reconstruo plataformas, integro serviços e trabalho na evolução de sistemas.</p>
          <ul className="about-tech" aria-label="Principais tecnologias">
            {['Node.js', 'TypeScript', 'Python', 'SQL / NoSQL'].map(tech => <li key={tech}>{tech}</li>)}
          </ul>
        </div>
        <div className="about-topics">
          {aboutTopics.map((topic, index) => (
            <details key={topic.title} name={`${id}-work-topics`} open={index === 0}>
              <summary onClick={event => {
                const details = event.currentTarget.parentElement as HTMLDetailsElement;
                requestAnimationFrame(() => { void revealTopic(details); });
              }}><span className="about-topic-label"><strong>{topic.title}</strong><small>{topic.preview}</small></span><span aria-hidden="true" /></summary>
              <div className="about-topic-body">
                <p>{topic.text}</p>
                <ul className="about-tags" aria-label={`Áreas: ${topic.title}`}>
                  {topic.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </details>
          ))}
        </div>
        <p className="about-language">{profile.languages.join(' · ')}</p>
      </div>
      <div id={`${id}-panel-1`} role="tabpanel" aria-labelledby={`${id}-tab-1`} hidden={tab !== 1} tabIndex={0}>
        <div className="about-personal-heading">
          <h3>O escritório também conta quem sou.</h3>
          <p>Escolha um objeto da estante para explorar.</p>
        </div>
        <div className="about-shelf" role="group" aria-label="Interesses pessoais">
          {aboutInterests.map((item, index) => (
            <button key={item.id} aria-pressed={interest === index} aria-controls={`${id}-interest`}
              onClick={() => setInterest(index)}>
              {item.id === 'football' ? (
                <img src="/images/interests/botafogo.png" alt="" width="52" height="60" className="about-crest" />
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d={interestPaths[index]} /></svg>
              )}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="about-interest" id={`${id}-interest`} aria-live="polite" aria-atomic="true">
          <h4>{selected.title}</h4>
          <p>{selected.text}</p>
          {selected.id === 'game' && (
            <ul className="about-games" aria-label="Jogos que gosto de jogar">
              {favoriteGames.map(game => <li key={game}>{game}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
