import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server;
let html;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  html = renderToStaticMarkup(createElement(App));
});

after(async () => {
  await server?.close();
});

test('la page présente clairement son état et ne promet pas des horaires disponibles', () => {
  assert.match(html, /Projet en construction/);
  assert.match(html, /Les données ne sont pas encore chargées/);
  assert.match(html, /les horaires ne sont pas disponibles/);
});

test('la page rend accessibles les rubriques prévues du réseau', () => {
  assert.match(html, /<main id="accueil">/);
  assert.match(html, /aria-label="Fonctionnalités prévues"/);
  for (const heading of ['Les lignes', 'Les arrêts', 'La carte']) {
    assert.ok(html.includes(`<h2>${heading}</h2>`), `Rubrique manquante : ${heading}`);
  }
});
