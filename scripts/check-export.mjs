import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../out");
const canonical = "https://barhaim.harav.fans/";
const portrait = "barhaim.webp";
const read = (file) => readFileSync(join(root, file), "utf8");

function page(file) {
  const html = read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const tag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  assert(tag.includes('lang="he"') && tag.includes('dir="rtl"'), file);
  assert.doesNotMatch(
    html,
    /<iframe\b|\shreflang=|media\.harav\.fans|example\.com|lorem ipsum/i,
    file,
  );
  if (file === "index.html")
    assert(html.includes('rel="canonical" href="' + canonical + '"'), file);
  else
    assert.match(
      html,
      /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i,
      file,
    );
  const body = html.split(/<body\b[^>]*>/i)[1] ?? "";
  assert(body.replace(/<[^>]*>/g, "").includes("הרב נתן שמעון בר חיים"), file);
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = new URL(url, canonical).pathname;
    assert(existsSync(join(root, path)), file + ": missing " + path);
  }
  return body;
}

assert.deepEqual(readdirSync(join(root, "figures")), [portrait]);
assert(read("robots.txt").includes("Sitemap: " + canonical + "sitemap.xml"));
assert(read("sitemap.xml").includes("<loc>" + canonical + "</loc>"));
assert(!existsSync(join(root, "en")));
const body = page("index.html");
assert(body.includes('class="rk site" dir="rtl" data-theme="study"'));
assert(body.includes('href="/figures/' + portrait + '"'));
for (const [, image] of body.matchAll(/\/figures\/([\w.-]+)/g))
  assert.equal(image, portrait);
const main = body.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
assert(main, "Missing main content");
assert.match(body, /class="signature" aria-label="הגיון לבב"/);
assert.match(main, /class="switch"/);
assert.match(main, /class="campus-link"/);
assert.match(main, /href="https:\/\/www.youtube.com\/watch\?v=5_2G7LjbjgM"/);
assert.match(main, /class="bookmark"/);
assert.match(main, /class="instrument"/);
assert.match(main, /class="electron"/);
assert.equal(main.match(/class="channel-light"/g)?.length, 22);
assert.equal(main.match(/class="sefirah-glow"/g)?.length, 10);
assert.match(main, /id="desk"/);
assert.match(body, /href="#desk"/);
assert.doesNotMatch(
  body,
  /<input\b|<article\b|<iframe\b|rk-search|lucide-zoom-in|class="enlarge"/,
);
assert.doesNotMatch(main, /הגיון לבב/);
const links = [...body.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)];
for (const [, url] of links)
  assert(
    ["#top", "#desk", "https://www.youtube.com/watch?v=5_2G7LjbjgM"].includes(
      url,
    ),
    "Unpublished link: " + url,
  );

// A client import can leak the catalog even if React never displays it.
for (const file of readdirSync(root, { recursive: true })) {
  if (!/\.(?:html|txt|js|css|json)$/.test(file)) continue;
  assert.doesNotMatch(
    read(file),
    /#(?:library|about)\b|book-link|study-reader|הגדלת האיור|לקריאה מתוך הגיון לבב|מה ראה בלעם|מאורות נתן|asif\.co\.il|machonso\.org|inn\.co\.il\/news\/301529|hanukkah-5787|uLP0ruyX1xQ|7auYaKA_6FA|DOSW2oXg2j8|Q05a23oI7YY/,
    "Unpublished material in " + file,
  );
}

const cover = page("cover/index.html");
assert.match(cover, /<main class="rk spread" dir="rtl">\s*<a class="cover" /);
assert.equal(cover.match(/<a\b/g)?.length, 1);
assert(cover.includes('href="' + canonical + '"'));
assert(cover.includes('class="cover-art"'));
assert(cover.includes('class="study"'));
assert.doesNotMatch(cover, /<button\b|<input\b|\/figures\//);
console.log("Verified " + canonical + " and its directory cover.");
