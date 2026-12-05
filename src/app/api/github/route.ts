import {NextResponse} from 'next/server';

type GithubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
};

const USERNAME = /^[a-z\d-]{1,39}$/i;

async function fetchRepos(username: string): Promise<GithubRepo[]> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`, {
    headers: {Accept: 'application/vnd.github+json', ...(token ? {Authorization: `Bearer ${token}`} : {})},
    next: {revalidate: 3600},
  });
  if (!response.ok) throw new Error('GitHub indisponível');
  return response.json();
}

export async function GET() {
  const username = process.env.GITHUB_USERNAME;
  if (!username || !USERNAME.test(username)) return NextResponse.json({configured: false, repositories: []});
  try {
    const repos = await fetchRepos(username);
    return NextResponse.json({
      configured: true,
      repositories: repos.map(r => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        stars: r.stargazers_count,
        language: r.language,
      })),
    });
  } catch {
    return NextResponse.json(
      {configured: true, repositories: [], error: 'Não foi possível consultar o GitHub.'},
      {status: 502},
    );
  }
}
