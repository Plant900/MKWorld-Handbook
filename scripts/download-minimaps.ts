/**
 * Downloads course and route minimaps from the Super Mario Wiki, as a stopgap
 * until we have our own traced SVGs. make-silhouettes.ts then turns them
 * into the maps the app shows.
 *
 *   npm run download-maps            # download missing images
 *   npm run download-maps -- --force # download everything again
 *   npm run maps                     # download, then make silhouettes
 *
 * Images go to map-sources/wiki/, which is gitignored: they're Nintendo's
 * artwork (the wiki uses them under fair use), so they aren't committed.
 *
 * Uses the MediaWiki API (https://www.mediawiki.org/wiki/API:Main_page).
 * Requests are made one at a time with a pause between them, to go easy on
 * a fan-run wiki.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const API = "https://www.mariowiki.com/api.php";
// Identify the script, as the wiki asks of automated clients.
const USER_AGENT = "MKWorldHandbookMapFetcher/0.1 (open-source fan project)";
const ROOT = join(import.meta.dirname, "..");
const OUT_DIR = join(ROOT, "map-sources/wiki");
const PAUSE_MS = 300;

/**
 * Course minimaps have no consistent naming on the wiki, so each one was
 * looked up by hand (from the "map" field of the course's infobox).
 *
 * `null` means no usable wiki map, so the course gets a hand-made one later:
 * - Bowser's Castle: no World map on the wiki.
 * - Crown City, Mario Circuit, Peach Stadium, Shy Guy Bazaar: several
 *   layouts, and one map per course can't show them all.
 */
const COURSE_MAP_FILES: Record<string, string | null> = {
  "acorn-heights": "Acorn Heights.png",
  "airship-fortress": "Airship Fortress (World).png",
  "boo-cinema": "MKWorld BooCinema Map.png",
  "bowsers-castle": null,
  "cheep-cheep-falls": "MW CCF map.png",
  "choco-mountain": "Choco Mountain (World).png",
  "crown-city": null,
  "dandelion-depths": "DandelionDepths-MKW.png",
  "desert-hills": "Desert Hills (World).png",
  "dino-dino-jungle": "DinoDinoJungle-MKW.png",
  "dk-pass": "DK Pass (World).png",
  "dk-spaceport": "DK Spaceport.png",
  "dry-bones-burnout": "NDBB-MKW.png",
  "faraway-oasis": "MKWorld FarawayOasis Map.png",
  "great-block-ruins": "MKWorld GreatQBlockRuins Map.png",
  "koopa-troopa-beach": "MKW KTB Layout.png",
  "mario-bros-circuit": "Mario Bros. Circuit.png",
  "mario-circuit": null,
  "moo-moo-meadows": "MooMooMeadows-MKW.png",
  "peach-beach": "MKWorld PeachBeach Map.png",
  "peach-stadium": null,
  "rainbow-road": "Rainbow Road (World).png",
  "salty-salty-speedway": "Salty Salty Speedway.png",
  "shy-guy-bazaar": null,
  "sky-high-sundae": "Sky-High Sundae (World).png",
  "starview-peak": "Starview Peak.png",
  "toads-factory": "ToadFactory-MKW.png",
  "wario-shipyard": "Wario Shipyard (World).png",
  "wario-stadium": "Wario Stadium (World).png",
  "whistlestop-summit": "Whistlestop Summit.png",
};

/** Other spellings the wiki uses in route file names. */
const NAME_ALIASES: Record<string, string> = {
  "Great Question Block Ruins": "great-block-ruins",
  "Mario Bros Circuit": "mario-bros-circuit",
  "Sky High Sundae": "sky-high-sundae",
};

interface Wanted {
  /** Course ID or "from__to"; also the file name and manifest key. */
  key: string;
  /** Wiki file name, without the "File:" prefix. */
  wikiFile: string;
  folder: "courses" | "routes";
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function api(params: Record<string, string>): Promise<any> {
  const url = `${API}?${new URLSearchParams({ ...params, format: "json" })}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  await sleep(PAUSE_MS);
  return res.json();
}

/** Display name → course ID, read from the course data files. */
function readCourseNames(): Map<string, string> {
  const dir = join(ROOT, "src/data/courses");
  const names = new Map<string, string>();
  for (const file of readdirSync(dir)) {
    const name = /name: "(.*)"/.exec(
      readFileSync(join(dir, file), "utf8"),
    )?.[1];
    if (name) names.set(name, file.replace(/\.ts$/, ""));
  }
  for (const [alias, id] of Object.entries(NAME_ALIASES)) names.set(alias, id);
  return names;
}

/** Route maps are the "<From> - <To>.png" images on the wiki's Route page. */
async function findRouteMaps(
  courseIds: Map<string, string>,
): Promise<Wanted[]> {
  const data = await api({
    action: "query",
    titles: "Route",
    prop: "images",
    imlimit: "max",
  });
  const page: any = Object.values(data.query.pages)[0];
  const wanted: Wanted[] = [];
  const seen = new Set<string>();
  for (const { title } of page.images as { title: string }[]) {
    // Old versions of a route and comparison images, not the current map.
    if (/pre v[\d.]+|differences/.test(title)) continue;
    const match = /^File:(.+) - (.+)\.png$/.exec(title);
    if (!match) continue;
    const from = courseIds.get(match[1]!);
    const to = courseIds.get(match[2]!);
    if (!from || !to) {
      console.warn(`  skipped (unknown course name): ${title}`);
      continue;
    }
    const key = `${from}__${to}`;
    if (seen.has(key)) {
      console.warn(`  skipped (second map for ${key}): ${title}`);
      continue;
    }
    seen.add(key);
    wanted.push({
      key,
      wikiFile: title.slice("File:".length),
      folder: "routes",
    });
  }
  return wanted;
}

/** Download URL of each wiki file, 50 per request (the API limit). */
async function getImageUrls(files: string[]): Promise<Map<string, string>> {
  const urls = new Map<string, string>();
  for (let i = 0; i < files.length; i += 50) {
    const batch = files.slice(i, i + 50);
    const data = await api({
      action: "query",
      titles: batch.map((f) => `File:${f}`).join("|"),
      prop: "imageinfo",
      iiprop: "url",
    });
    // The API may rewrite titles (e.g. underscores); map them back.
    const renamed = new Map<string, string>(
      (data.query.normalized ?? []).map((n: any) => [n.to, n.from]),
    );
    for (const page of Object.values<any>(data.query.pages)) {
      const ii = page.imageinfo?.[0];
      if (!ii) continue;
      const title: string = renamed.get(page.title) ?? page.title;
      urls.set(title.slice("File:".length), ii.url);
    }
  }
  return urls;
}

async function main() {
  const force = process.argv.includes("--force");
  const courseIds = readCourseNames();

  const wanted: Wanted[] = [];
  for (const [key, wikiFile] of Object.entries(COURSE_MAP_FILES)) {
    if (wikiFile) wanted.push({ key, wikiFile, folder: "courses" });
    else console.log(`  skipped course (needs a hand-made map): ${key}`);
  }
  console.log("Finding route maps...");
  wanted.push(...(await findRouteMaps(courseIds)));

  console.log(`Looking up ${wanted.length} images...`);
  const urls = await getImageUrls(wanted.map((w) => w.wikiFile));

  let downloaded = 0;
  for (const w of wanted) {
    const url = urls.get(w.wikiFile);
    if (!url) {
      console.warn(`  not on the wiki: ${w.wikiFile}`);
      continue;
    }
    const path = join(OUT_DIR, w.folder, `${w.key}.png`);
    if (force || !existsSync(path)) {
      mkdirSync(join(OUT_DIR, w.folder), { recursive: true });
      const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
      if (!res.ok) throw new Error(`${res.status} downloading ${url}`);
      writeFileSync(path, Buffer.from(await res.arrayBuffer()));
      await sleep(PAUSE_MS);
      downloaded++;
      process.stdout.write(`\r  downloaded ${downloaded}`);
    }
  }
  console.log(`\nDone: ${downloaded} downloaded to map-sources/wiki/.`);
}

await main();
