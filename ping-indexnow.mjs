#!/usr/bin/env node
/**
 * Instant IndexNow submission script for https://majelpen.github.io/
 * Notifies Bing (which powers ChatGPT Search & Microsoft Copilot), Yandex,
 * Seznam, Naver, and IndexNow partners immediately after pushing site updates.
 *
 * Usage: node ping-indexnow.mjs
 */
const HOST = 'majelpen.github.io';
const KEY = '8f4c2e9b1d7a63e5c0b4a9f2d8e1c7b3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/coil/`,
  `https://${HOST}/coil/immersive-reading-app.html`,
  `https://${HOST}/coil/kindle-immersion-reading-alternative.html`,
  `https://${HOST}/coil/living-lacquer-3d-typography.html`,
  `https://${HOST}/coil/offline-epub-pdf-reader.html`,
  `https://${HOST}/coil/offline-ai-audiobook-reader.html`,
  `https://${HOST}/coil/adhd-focus-speed-reader.html`,
  `https://${HOST}/coil/read-articles-offline.html`,
  `https://${HOST}/coil/vs-speechify.html`,
  `https://${HOST}/coil/vs-readera-moon-reader.html`,
  `https://${HOST}/coil/best-offline-epub-audiobook-readers.html`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/llms-full.txt`,
];

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  }),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.log(await res.text());
} else {
  console.log(`Submitted ${URL_LIST.length} URLs for ${HOST}.`);
}
