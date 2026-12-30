import { defineConfig } from 'astro/config';

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo". The Pages URL comes from it.
// For a custom domain, replace this logic with: site: 'https://example.com'
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const host = owner ? `${owner.toLowerCase()}.github.io` : undefined;
const isUserSite = repo?.toLowerCase() === host;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  base: repo && !isUserSite ? `/${repo}` : '/',
});
