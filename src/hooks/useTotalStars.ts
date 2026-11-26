import { useEffect, useState } from 'react';

// Total stars across Beatrice's repositories. Prefers the cached /api/stars
// endpoint (Vercel); falls back to GitHub directly, cached per browser.
const REPOS = [
  'JayDev-27/beatrice-voicechanger-macos',
  'JayDev-27/beatrice-voicechanger-windows',
  'JayDev-27/beatrice-trainer-macos',
  'JayDev-27/beatrice-trainer-windows',
  'JayDev-27/beatrice-colab',
  'JayDev-27/beatrice-dataset-webui-macos',
  'JayDev-27/beatrice-dataset-webui-windows',
  'JayDev-27/beatrice-voice-models',
  'JayDev-27/beatrice-website',
];
const CACHE_KEY = 'beatrice-total-stars';
const TTL = 60 * 60 * 1000;

async function fromApi(): Promise<number> {
  const res = await fetch('/api/stars');
  if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error('no api');
  const data = await res.json();
  if (typeof data.total !== 'number') throw new Error('bad api');
  return data.total;
}

async function fromGitHub(): Promise<number> {
  const get = async (path: string) => {
    const res = await fetch(`https://api.github.com/${path}`);
    if (!res.ok) return null;
    return res.json();
  };
  const results = await Promise.all(REPOS.map((r) => get(`repos/${r}`)));
  const unique = new Map((results.filter(Boolean) as { full_name: string; stargazers_count: number }[]).map((r) => [r.full_name, r.stargazers_count]));
  return [...unique.values()].reduce((a, b) => a + b, 0);
}

export function useTotalStars(): number | null {
  const [stars, setStars] = useState<number | null>(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      return cached && typeof cached.total === 'number' ? cached.total : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.at < TTL) return;
    } catch {
      /* ignore */
    }
    fromApi()
      .catch(fromGitHub)
      .then((total) => {
        if (cancelled) return;
        setStars(total);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ total, at: Date.now() })); } catch { /* ignore */ }
      })
      .catch(() => { /* keep whatever we had */ });
    return () => { cancelled = true; };
  }, []);

  return stars;
}
