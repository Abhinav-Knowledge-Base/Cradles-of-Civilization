import fs from 'node:fs';
import path from 'node:path';

export interface EpisodeMetadata {
  id: string;
  seasonNum: number;
  seasonSlug: string;
  seasonTitle: string;
  seasonDescription: string;
  seasonBadge: string;
  epNum: number;
  slug: string;
  filename: string;
  title: string;
  cleanTitle: string;
  logline: string;
  years: string;
  seasonField: string;
  beforeAfter: string;
  raw: string;
  wordCount: number;
  readingMinutes: number;
  imagePrompt: string;
  imageSrc: string | null;
  prevEpisode?: { seasonSlug: string; slug: string; title: string; epNum: number } | null;
  nextEpisode?: { seasonSlug: string; slug: string; title: string; epNum: number } | null;
}

export interface SeasonInfo {
  number: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  color: string;
  accent: string;
  icon: string;
  episodeCount: number;
  episodes: EpisodeMetadata[];
}

export const SEASONS_CONFIG: Record<string, { title: string; tagline: string; description: string; color: string; accent: string; icon: string }> = {
  'season-01': {
    title: 'The Word and the Ground',
    tagline: 'Defining Civilization, Surplus, Trait Lists, and Radiocarbon Dates',
    description: 'Episodes 1–8 build the analytical tools: museum classifications, V. Gordon Childe’s trait list, carbon dating versus king lists, and separating farming, cities, states, and scripts.',
    color: '#d97736',
    accent: '#fb923c',
    icon: '🏺',
  },
  'season-02': {
    title: 'Mesopotamia',
    tagline: 'Tigris-Euphrates Alluvium, Uruk, Cuneiform & Law',
    description: 'Moving river courses, Ubaid villages, Uruk proto-cuneiform administration, temple ration bowls, city-states, Akkad, Ur III, and the Stele at Susa.',
    color: '#b45309',
    accent: '#f59e0b',
    icon: '📜',
  },
  'season-03': {
    title: 'The Nile',
    tagline: 'The Counted Flood, Unification, Pyramids & Kerma',
    description: 'The countable flood, Naqada cemeteries, the Narmer Palette, early state administration, pyramid logistics, hieroglyphic monuments, and the cataract hinge to Nubia.',
    color: '#0284c7',
    accent: '#38bdf8',
    icon: '🌊',
  },
  'season-04': {
    title: 'The Indus Basin',
    tagline: 'A Basin Not a Nation: Harappa, Mohenjo-daro & Standardized Brick',
    description: 'Urban grids, standardized 1:2:4 bricks and weights, drains, animal seals, Mesopotamian mentions of Meluhha, and regional post-urban transitions without collapse myths.',
    color: '#0d9488',
    accent: '#2dd4bf',
    icon: '🧱',
  },
  'season-05': {
    title: 'East Asia',
    tagline: 'Millet & Rice, Liangzhu Jade, Oracle Bones & Anyang Bronze',
    description: 'North and south ecological landscapes, Liangzhu water engineering, Erlitou bronze, oracle bone divination script, Anyang royal tombs, and the Zhou lineage state.',
    color: '#16a34a',
    accent: '#4ade80',
    icon: '🐉',
  },
  'season-06': {
    title: 'Mesoamerica',
    tagline: 'Domestication of Maize, Olmec Stone, Monte Albán & Maya Time',
    description: 'The millennial evolution of teosinte into maize, the Olmec horizon without a single mother culture, bark paper and stelae calendars, Teotihuacan, and plural Maya endings.',
    color: '#ea580c',
    accent: '#f97316',
    icon: '🌽',
  },
  'season-07': {
    title: 'The Andes',
    tagline: 'Caral Monumentality, Chavín, Moche, Quipu & The Late Inca',
    description: 'Vertical ecology across coast and cordillera, Caral sunken plazas without writing, Chavín temple acoustics, Moche iconography, the knotted quipu archive, and the late Inca empire.',
    color: '#c026d3',
    accent: '#e879f9',
    icon: '🧶',
  },
  'season-08': {
    title: 'Africa Beyond the Short List',
    tagline: 'Kerma, Meroë, Aksum, Jenne-Jeno & The Myth of Isolation',
    description: 'Why older lists were short, the kingdom of Kerma, Meroitic script, Aksumite stelae and coinage, Jenne-Jeno urbanism without palaces, and independent African innovation.',
    color: '#e11d48',
    accent: '#fb7185',
    icon: '🌍',
  },
  'season-09': {
    title: 'Secondary Centers & Open Questions',
    tagline: 'States in Traffic, Cahokia, Amazonian Dark Earths & The Open Count',
    description: 'Palatial Aegean, Cahokia mounds, Amazonian terra preta earthworks, water and state power, councils versus kings, regional collapse debates, and keeping the civilizational count open.',
    color: '#7c3aed',
    accent: '#a78bfa',
    icon: '🏛️',
  },
};

let cachedEpisodes: EpisodeMetadata[] | null = null;

export function getAllEpisodes(): EpisodeMetadata[] {
  if (cachedEpisodes) return cachedEpisodes;

  const seasonsBase = path.resolve('..', 'seasons');
  if (!fs.existsSync(seasonsBase)) return [];

  const seasonSlugs = Object.keys(SEASONS_CONFIG).sort();
  const fileEntries: { seasonSlug: string; filename: string; filepath: string }[] = [];

  for (const seasonSlug of seasonSlugs) {
    const epDir = path.join(seasonsBase, seasonSlug, 'episodes');
    if (!fs.existsSync(epDir)) continue;
    for (const filename of fs.readdirSync(epDir)) {
      if (!/^\d{1,3}\s+.+\.md$/.test(filename)) continue;
      fileEntries.push({
        seasonSlug,
        filename,
        filepath: path.join(epDir, filename),
      });
    }
  }

  fileEntries.sort(
    (a, b) =>
      parseInt(a.filename.match(/^(\d+)/)?.[1] || '0', 10) -
      parseInt(b.filename.match(/^(\d+)/)?.[1] || '0', 10)
  );

  const episodes: EpisodeMetadata[] = [];

  for (const { seasonSlug, filename, filepath } of fileEntries) {
    const epNum = parseInt(filename.match(/^(\d+)/)?.[1] || '0', 10);
    const seasonNum = parseInt(seasonSlug.replace('season-', ''), 10);
    const cfg = SEASONS_CONFIG[seasonSlug] || {
      title: `Season ${seasonNum}`,
      tagline: '',
      description: '',
      color: '#d97736',
      accent: '#fb923c',
      icon: '🏛️',
    };

    const raw = fs.readFileSync(filepath, 'utf-8');

    // Title
    const titleMatch = raw.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : filename.replace(/\.md$/, '');
    const cleanTitle = title.replace(/^Ep\s+\d+\s*[—–-]\s*/i, '');

    // Slug: ep-01-what-the-word-did
    const namePart = filename.replace(/^\d{2}\s+/, '').replace(/\.md$/, '');
    const slug = `ep-${String(epNum).padStart(2, '0')}-${namePart.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

    // Extract table fields
    const loglineMatch = raw.match(/\|\s*\*\*Logline\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const logline = loglineMatch ? loglineMatch[1].trim() : cleanTitle;

    const yearsMatch = raw.match(/\|\s*\*\*Years\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const years = yearsMatch ? yearsMatch[1].trim() : '';

    const seasonMatch = raw.match(/\|\s*\*\*Season\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const seasonField = seasonMatch ? seasonMatch[1].trim() : cfg.title;

    const beforeAfterMatch = raw.match(/\|\s*\*\*Before \/ after\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const beforeAfter = beforeAfterMatch ? beforeAfterMatch[1].trim() : '';

    const wordCount = raw.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(3, Math.ceil(wordCount / 220));

    // Curated archaeological documentary prompt
    const imagePrompt = `Archaeological documentary cinematography for "${cleanTitle}" (${years || 'Ancient Urbanism'}): authentic excavation textures, mudbrick, river alluvium, carved stone or inscribed clay tablets, dramatic desert or wetland dawn lighting, museum-grade historical realism, 16:9 widescreen composition.`;

    episodes.push({
      id: `${seasonSlug}/${slug}`,
      seasonNum,
      seasonSlug,
      seasonTitle: cfg.title,
      seasonDescription: cfg.description,
      seasonBadge: `Season ${seasonNum}`,
      epNum,
      slug,
      filename,
      title,
      cleanTitle,
      logline,
      years,
      seasonField,
      beforeAfter,
      raw,
      wordCount,
      readingMinutes,
      imagePrompt,
      imageSrc: null,
    });
  }

  // Prev / next pointers
  for (let i = 0; i < episodes.length; i++) {
    if (i > 0) {
      episodes[i].prevEpisode = {
        seasonSlug: episodes[i - 1].seasonSlug,
        slug: episodes[i - 1].slug,
        title: episodes[i - 1].title,
        epNum: episodes[i - 1].epNum,
      };
    }
    if (i < episodes.length - 1) {
      episodes[i].nextEpisode = {
        seasonSlug: episodes[i + 1].seasonSlug,
        slug: episodes[i + 1].slug,
        title: episodes[i + 1].title,
        epNum: episodes[i + 1].epNum,
      };
    }
  }

  cachedEpisodes = episodes;
  return episodes;
}

export function getAllSeasons(): SeasonInfo[] {
  const all = getAllEpisodes();
  const seasonSlugs = Object.keys(SEASONS_CONFIG);

  return seasonSlugs.map((slug) => {
    const cfg = SEASONS_CONFIG[slug];
    const eps = all.filter((e) => e.seasonSlug === slug);
    const sNum = parseInt(slug.replace('season-0', '').replace('season-', ''), 10);

    return {
      number: sNum,
      slug,
      title: cfg.title,
      tagline: cfg.tagline,
      description: cfg.description,
      color: cfg.color,
      accent: cfg.accent,
      icon: cfg.icon,
      episodeCount: eps.length,
      episodes: eps,
    };
  });
}

export function getSeason(slug: string): SeasonInfo | undefined {
  return getAllSeasons().find((s) => s.slug === slug);
}

export function getEpisode(seasonSlug: string, slug: string): EpisodeMetadata | undefined {
  return getAllEpisodes().find((e) => e.seasonSlug === seasonSlug && e.slug === slug);
}

export function getReadmeRaw(): string {
  const p = path.resolve('..', 'README.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getPathsRaw(): string {
  const p = path.resolve('..', 'SEASONS_AND_PATHS.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getMatrixRaw(): string {
  const p = path.resolve('..', 'COMPARATIVE_MATRIX.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getGuideRaw(): string {
  const p = path.resolve('..', 'PRODUCTION_GUIDE.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getSourcesRaw(): string {
  const p = path.resolve('..', 'SOURCE_CATALOG.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getFactcheckRaw(): string {
  const p = path.resolve('..', 'RIGHTS_AND_FACTCHECK.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}
