import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const read = (path) => readFileSync(resolve(path), 'utf8');
const app = read('src/App.jsx');
const service = read('src/services/api.js');
const routes = ['/', '/characters', '/characters/:id', '/episodes', '/episodes/:id', '/locations', '/locations/:id'];
for (const route of routes) {
  assert.ok(app.includes(`path="${route}"`), `Missing route: ${route}`);
}
assert.ok(service.includes('https://rickandmortyapi.com/api'), 'API base URL missing');
for (const name of ['Home', 'Characters', 'CharacterDetail', 'Episodes', 'EpisodeDetail', 'Locations', 'LocationDetail']) {
  const path = `src/pages/${name}.jsx`;
  assert.ok(existsSync(path), `Missing page: ${path}`);
  const source = read(path);
  assert.ok(source.includes('apiFetch('), `${name} must use shared API service`);
  assert.ok(!source.includes('https://rickandmortyapi.com/api'), `${name} duplicates API base URL`);
}
for (const path of ['src/components/Navbar.jsx', 'src/components/Footer.jsx', 'src/components/PortalProvider.jsx', 'src/components/FloatingPlanets.jsx', 'src/index.css']) {
  assert.ok(existsSync(path), `Missing component: ${path}`);
}
assert.ok(read('src/pages/Characters.jsx').includes('setPage(1)'), 'Character search should reset pagination');
console.log('PASS: routes, 7 pages, shared API service, UI components and pagination checks');
