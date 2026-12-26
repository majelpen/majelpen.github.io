#!/usr/bin/env node
const HOST = "majelpen.github.io";
const KEY = "8f4c2e9b1d7a63e5c0b4a9f2d8e1c7b3";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const URL_LIST = [
  "https://majelpen.github.io/",
  "https://majelpen.github.io/coil/",
  "https://majelpen.github.io/coil/books/",
  "https://majelpen.github.io/coil/how-to-guide.html",
  "https://majelpen.github.io/coil/immersive-reading-app.html",
  "https://majelpen.github.io/coil/kindle-immersion-reading-alternative.html",
  "https://majelpen.github.io/coil/living-lacquer-3d-typography.html",
  "https://majelpen.github.io/coil/offline-epub-pdf-reader.html",
  "https://majelpen.github.io/coil/offline-ai-audiobook-reader.html",
  "https://majelpen.github.io/coil/adhd-focus-speed-reader.html",
  "https://majelpen.github.io/coil/read-articles-offline.html",
  "https://majelpen.github.io/coil/vs-speechify.html",
  "https://majelpen.github.io/coil/vs-readera-moon-reader.html",
  "https://majelpen.github.io/coil/best-offline-epub-audiobook-readers.html",
  "https://majelpen.github.io/llms.txt",
  "https://majelpen.github.io/llms-full.txt",
  "https://majelpen.github.io/coil/books/a-christmas-carol.html",
  "https://majelpen.github.io/coil/books/a-tale-of-two-cities.html",
  "https://majelpen.github.io/coil/books/alice-in-wonderland.html",
  "https://majelpen.github.io/coil/books/anna-karenina.html",
  "https://majelpen.github.io/coil/books/crime-and-punishment.html",
  "https://majelpen.github.io/coil/books/dracula.html",
  "https://majelpen.github.io/coil/books/frankenstein.html",
  "https://majelpen.github.io/coil/books/great-expectations.html",
  "https://majelpen.github.io/coil/books/heart-of-darkness.html",
  "https://majelpen.github.io/coil/books/huckleberry-finn.html",
  "https://majelpen.github.io/coil/books/jane-eyre.html",
  "https://majelpen.github.io/coil/books/jekyll-and-hyde.html",
  "https://majelpen.github.io/coil/books/king-james-bible-psalms-genesis.html",
  "https://majelpen.github.io/coil/books/les-miserables.html",
  "https://majelpen.github.io/coil/books/life-of-frederick-douglass.html",
  "https://majelpen.github.io/coil/books/meditations.html",
  "https://majelpen.github.io/coil/books/moby-dick.html",
  "https://majelpen.github.io/coil/books/peter-pan.html",
  "https://majelpen.github.io/coil/books/pride-and-prejudice.html",
  "https://majelpen.github.io/coil/books/romeo-and-juliet.html",
  "https://majelpen.github.io/coil/books/sherlock-holmes.html",
  "https://majelpen.github.io/coil/books/the-art-of-war.html",
  "https://majelpen.github.io/coil/books/the-brothers-karamazov.html",
  "https://majelpen.github.io/coil/books/the-count-of-monte-cristo.html",
  "https://majelpen.github.io/coil/books/the-dead-dubliners.html",
  "https://majelpen.github.io/coil/books/the-great-gatsby.html",
  "https://majelpen.github.io/coil/books/the-odyssey.html",
  "https://majelpen.github.io/coil/books/the-picture-of-dorian-gray.html",
  "https://majelpen.github.io/coil/books/the-raven.html",
  "https://majelpen.github.io/coil/books/the-scarlet-letter.html",
  "https://majelpen.github.io/coil/books/the-yellow-wallpaper.html",
  "https://majelpen.github.io/coil/books/tom-sawyer.html",
  "https://majelpen.github.io/coil/books/treasure-island.html",
  "https://majelpen.github.io/coil/books/walden.html",
  "https://majelpen.github.io/coil/books/war-of-the-worlds.html",
  "https://majelpen.github.io/coil/books/wuthering-heights.html"
];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: URL_LIST }),
});
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) console.log(await res.text());
else console.log(`Submitted ${URL_LIST.length} URLs for ${HOST}.`);
