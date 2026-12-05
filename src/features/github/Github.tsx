'use client';
import {useEffect, useState} from 'react';
import {profile} from '../../content/profile';

type Repo = {name: string; url: string; description: string | null; stars: number; language: string | null};
type Data = {configured: boolean; error?: string; repositories: Repo[]};

function Repositories() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github', {signal: controller.signal})
      .then(r => r.json())
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setData({configured: true, repositories: [], error: 'GitHub indisponível.'});
      });
    return () => controller.abort();
  }, []);

  if (!data) return <p className="soon">Consultando repositórios…</p>;
  if (!data.configured) return <p className="soon">Configure GITHUB_USERNAME no arquivo .env.local.</p>;
  if (data.error) return <p className="soon">{data.error}</p>;
  return (
    <ul className="projects">
      {data.repositories.map(r => (
        <li key={r.name}>
          <h3>
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.name}
            </a>
          </h3>
          <p>{r.description || 'Repositório público'}</p>
          <small>
            {r.language || 'Código'} · {r.stars} estrelas
          </small>
        </li>
      ))}
      {!data.repositories.length && (
        <li>
          <p className="soon">Nenhum repositório público encontrado.</p>
        </li>
      )}
    </ul>
  );
}

/** Profile link when configured, otherwise the public repositories fetched through the server route. */
export default function Github() {
  return profile.github ? (
    <a className="cta" href={profile.github}>
      Abrir GitHub
    </a>
  ) : (
    <Repositories />
  );
}
