export type BottleArchitectureId = 'garden' | 'desert' | 'royal-arch';

export interface FragranceNoteSlot {
  tier: 'Top Impression' | 'Heart Architecture' | 'Base Resonance';
  status: 'Editable Formulation Slot';
  poeticDirection: string;
  /** Populate with finalized ingredients once laboratory trials are locked */
  finalizedNotes: string[];
}

export interface BottleHotspot {
  id: string;
  label: string;
  detail: string;
  position: [number, number, number];
}

export interface FragranceUniverse {
  id: string;
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  storyTitle: string;
  colorIdentityName: string;
  colorIdentityDescription: string;
  /**
   * Optional path to a production .glb / .gltf bottle model placed in /public/models/.
   * When null, LILÉORA renders the bespoke procedural Three.js architectural crystal flacon.
   */
  glbModelUrl: string | null;
  bottleShape: BottleArchitectureId;
  bottleName: string;
  bottleDirection: string[];
  capMaterialName: string;
  glassTintHex: string;
  liquidTintHex: string;
  capHex: string;
  /** Atmospheric universe styling tokens */
  theme: {
    pageBg: string;
    surfaceBg: string;
    textPrimary: string;
    textSecondary: string;
    accentHex: string;
    accentSoftHex: string;
    borderClass: string;
    isDark: boolean;
  };
  image: string;
  imageAlt: string;
  cinematicIntro: string;
  narrativeParagraphs: string[];
  artisticInspiration: {
    place: string;
    light: string;
    architecture: string;
    emotion: string;
  };
  packagingPresentation: string;
  notesArchitecture: FragranceNoteSlot[];
  hotspots: BottleHotspot[];
  /** Sample allocation pricing (illustrative pre-launch preview) */
  volumeMl: number;
  concentration: string;
  samplePriceMad: number;
}

export const FRAGRANCES: FragranceUniverse[] = [
  {
    id: 'lost-garden',
    slug: 'the-lost-garden',
    number: '01',
    name: 'THE LOST GARDEN',
    subtitle: 'Eau de Parfum — Botanical Sanctuary',
    storyTitle: 'The Secret of a Forgotten Garden',
    colorIdentityName: 'MYSTIC JADE',
    colorIdentityDescription:
      'Translucent smoky jade green with subtle slate-grey mineral undertones, evoking morning mist suspended beneath carved limestone arches.',
    glbModelUrl: null,
    bottleShape: 'garden',
    bottleName: 'The Sanctuary Flacon',
    bottleDirection: [
      'Sculptural soft-curved glass monolith with recessed Moroccan arch silhouette',
      'Weighted crystal base engineered for calm architectural equilibrium',
      'Fine geometric fluting along the shoulders catching morning refraction',
      'Sculptural champagne-gold cap crowned with the LILÉORA medallion',
    ],
    capMaterialName: 'Brushed Champagne Gold',
    glassTintHex: '#5D7D72',
    liquidTintHex: '#4A6E62',
    capHex: '#D1B37A',
    theme: {
      pageBg: '#101B18',
      surfaceBg: '#162521',
      textPrimary: '#F4F1EA',
      textSecondary: '#B8C4BE',
      accentHex: '#8FB0A3',
      accentSoftHex: '#C8A96E',
      borderClass: 'border-emerald-jade/40',
      isDark: true,
    },
    image: '/images/universe-lost-garden.jpg',
    imageAlt:
      'Sunlit morning mist inside an ancient Moroccan riad courtyard framed by a carved limestone arch, with smoky jade leaves and white blossoms',
    cinematicIntro:
      'An imaginary hidden Moroccan garden inside an ancient riad, discovered at the first silver breath of dawn.',
    narrativeParagraphs: [
      'Behind an unmarked cedar door, time slows to the cadence of still water in a carved marble basin. Morning light filters gently through hand-carved plaster arches, illuminating dew-covered foliage in muted tones of smoky jade.',
      'Hints of pale orange blossom and night-blooming jasmine linger in the cool courtyard air—never loud, never hurried—creating an atmosphere that is peaceful, mysterious, and quietly poetic.',
    ],
    artisticInspiration: {
      place: 'A secluded ancient riad courtyard in quiet repose',
      light: 'Silver-ivory dawn piercing carved limestone arches',
      architecture: 'Hand-carved plaster lattices & sunken marble basin',
      emotion: 'Serene solitude, botanical grace, whispered intimacy',
    },
    packagingPresentation:
      'Housed in an ivory linen-textured architectural coffret lined with pale celadon-indigo raw silk and sealed with a hairline champagne-gold geometric frame.',
    notesArchitecture: [
      {
        tier: 'Top Impression',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Luminous morning air, cool dew, and translucent citrus-petal freshness.',
        finalizedNotes: [],
      },
      {
        tier: 'Heart Architecture',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Courtyard orange blossom and nocturnal jasmine veiled in soft mist.',
        finalizedNotes: [],
      },
      {
        tier: 'Base Resonance',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Damp limestone, quiet woods, and lingering skin-soft elegance.',
        finalizedNotes: [],
      },
    ],
    hotspots: [
      {
        id: 'cap',
        label: 'Champagne Gold Crown',
        detail: 'Sculptural champagne-gold cap weighted for a ceremonial tactile reveal.',
        position: [0, 1.48, 0.25],
      },
      {
        id: 'arch',
        label: 'Recessed Riad Facet',
        detail: 'Subtle curved glass silhouette echoing a serene Moroccan courtyard arch.',
        position: [0.35, 0.3, 0.35],
      },
      {
        id: 'base',
        label: 'Heavy Crystal Plinth',
        detail: 'Thick optical glass base refracting translucent Mystic Jade depth.',
        position: [-0.25, -0.85, 0.35],
      },
    ],
    volumeMl: 100,
    concentration: 'Extrait & Eau de Parfum Study',
    samplePriceMad: 2450,
  },
  {
    id: 'desert-whisper',
    slug: 'desert-whisper',
    number: '02',
    name: 'DESERT WHISPER',
    subtitle: 'Eau de Parfum — Horizon Study',
    storyTitle: 'The Soul of the Golden Dunes',
    colorIdentityName: 'DESERT AMBER',
    colorIdentityDescription:
      'Rich burnt amber, dark honey, and warm golden copper undertones that shift like sunlit sand ridges at dusk.',
    glbModelUrl: null,
    bottleShape: 'desert',
    bottleName: 'The Dune Silhouette Flacon',
    bottleDirection: [
      'Distinctive asymmetric sculptural silhouette inspired by wind-carved desert sand',
      'Fluid undulating glass contours catching golden copper reflections',
      'Weighted rounded plinth cradling warm burnt-amber crystal glass',
      'Brushed antique-gold metallic cap shaped as a sleek horizon crest',
    ],
    capMaterialName: 'Brushed Antique Gold',
    glassTintHex: '#B66A30',
    liquidTintHex: '#944D1B',
    capHex: '#A6864B',
    theme: {
      pageBg: '#19110B',
      surfaceBg: '#241810',
      textPrimary: '#FAF3EA',
      textSecondary: '#D2BCAA',
      accentHex: '#D48C4E',
      accentSoftHex: '#C8A96E',
      borderClass: 'border-amber-honey/35',
      isDark: true,
    },
    image: '/images/universe-desert-whisper.jpg',
    imageAlt:
      'Sweeping Moroccan Sahara sand dunes at sunset illuminated in burnt amber, honey, and copper tones against deep shadows',
    cinematicIntro:
      'An imaginary journey through the Moroccan desert at sunset, where silence becomes luminous gold.',
    narrativeParagraphs: [
      'As the sun descends toward the southern horizon, endless ridges of sand ignite in shades of burnt amber, raw honey, and burnished copper. Warm wind traces fleeting calligraphy across the dunes.',
      'DESERT WHISPER captures that suspended moment between day and twilight—warm air, monumental stillness, radiant freedom, and an unspoken sensual gravity that stays long after dusk.',
    ],
    artisticInspiration: {
      place: 'Vast sculpted dunes at the edge of the Moroccan Sahara',
      light: 'Low golden-copper sunset casting velvet ridge shadows',
      architecture: 'Organic wind-swept geometry & nomadic brass vessels',
      emotion: 'Quiet radiance, boundless freedom, warm serenity',
    },
    packagingPresentation:
      'Presented in a warm sand-ivory rigid architectural case with bronze-gold foil geometry and a deep umber-indigo silk interior.',
    notesArchitecture: [
      {
        tier: 'Top Impression',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Sun-warmed air, dry radiant spice shimmer, and golden light.',
        finalizedNotes: [],
      },
      {
        tier: 'Heart Architecture',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Ambered resinous warmth tempered by velvety desert floral stillness.',
        finalizedNotes: [],
      },
      {
        tier: 'Base Resonance',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Deep honeyed mineral warmth, smooth woods, and luminous trail.',
        finalizedNotes: [],
      },
    ],
    hotspots: [
      {
        id: 'crest-cap',
        label: 'Antique Gold Crest',
        detail: 'Warm brushed antique-gold metallic cap echoing a sculpted dune ridge.',
        position: [0, 1.44, 0.25],
      },
      {
        id: 'wave',
        label: 'Flowing Sand Contours',
        detail: 'Fluid asymmetrical glass walls engineered to bend amber light across every curve.',
        position: [-0.42, 0.2, 0.3],
      },
      {
        id: 'amber-core',
        label: 'Desert Amber Elixir',
        detail: 'Deep honey-copper refraction within thick optical glass.',
        position: [0.3, -0.75, 0.35],
      },
    ],
    volumeMl: 100,
    concentration: 'Extrait & Eau de Parfum Study',
    samplePriceMad: 2650,
  },
  {
    id: 'midnight-in-fez',
    slug: 'midnight-in-fez',
    number: '03',
    name: 'MIDNIGHT IN FEZ',
    subtitle: 'Eau de Parfum — Nocturnal Architecture',
    storyTitle: 'A Night Wrapped in Mystery',
    colorIdentityName: 'MIDNIGHT SAPPHIRE',
    colorIdentityDescription:
      'Deep royal sapphire blue with velvet indigo undertones, inspired by nocturnal skies above carved cedarwood and lantern-lit stone.',
    glbModelUrl: null,
    bottleShape: 'royal-arch',
    bottleName: 'The Royal Arch',
    bottleDirection: [
      'Architectural sculptural flacon crowned by an iconic Moroccan pointed-arch silhouette',
      'Heavy bevelled crystal base anchoring an austere monolith form',
      'Subtle engraved geometric zellige-inspired linework framing the front face',
      'THE GOLDEN SEAL: an octagonal antique-gold geometric cap',
    ],
    capMaterialName: 'The Golden Seal — Antique Brass Gold',
    glassTintHex: '#234596',
    liquidTintHex: '#152B66',
    capHex: '#C5A260',
    theme: {
      pageBg: '#090E1E',
      surfaceBg: '#0F1831',
      textPrimary: '#F7F5F0',
      textSecondary: '#B3BCD6',
      accentHex: '#8E9ED4',
      accentSoftHex: '#C8A96E',
      borderClass: 'border-lilac-soft/25',
      isDark: true,
    },
    image: '/images/universe-midnight-fez.jpg',
    imageAlt:
      'Nocturnal passage in ancient Fez with carved cedarwood doors and a Moroccan arch bathed in deep sapphire shadows and warm brass lantern light',
    cinematicIntro:
      'An imaginary nighttime journey through the ancient labyrinthine streets of Fez, lit only by pierced brass lanterns.',
    narrativeParagraphs: [
      'After midnight, the medina of Fez transforms into an austere symphony of deep indigo shadow and carved geometry. Heavy cedarwood doors stand closed in silence; a single brass lantern traces lace-like light across ancient stone.',
      'MIDNIGHT IN FEZ embodies royal composure and nocturnal intrigue—a regal dialogue between architectural shadow, sapphire depth, and the warm gleam of The Golden Seal.',
    ],
    artisticInspiration: {
      place: 'Historic medina passages and carved cedar portals of Fez',
      light: 'Pierced brass lantern glow cutting through royal sapphire night',
      architecture: 'Pointed Andalusian-Moroccan arches & engraved zellige symmetry',
      emotion: 'Nocturnal majesty, veiled mystery, timeless poise',
    },
    packagingPresentation:
      'Enveloped in a midnight-navy architectural coffret embossed with The Golden Seal medallion and lined in royal indigo silk.',
    notesArchitecture: [
      {
        tier: 'Top Impression',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Cool nocturnal air and crisp aromatic shadow beneath stone vaults.',
        finalizedNotes: [],
      },
      {
        tier: 'Heart Architecture',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Carved cedarwood, warm lantern-lit spices, and indigo iris poise.',
        finalizedNotes: [],
      },
      {
        tier: 'Base Resonance',
        status: 'Editable Formulation Slot',
        poeticDirection: 'Velvet nocturnal depth, sacred resins, and regal longevity.',
        finalizedNotes: [],
      },
    ],
    hotspots: [
      {
        id: 'golden-seal',
        label: 'The Golden Seal',
        detail: 'Octagonal antique-gold geometric cap crowned with a Moroccan architectural motif.',
        position: [0, 1.5, 0.25],
      },
      {
        id: 'royal-arch',
        label: 'The Royal Arch Relief',
        detail: 'Sculpted pointed Moroccan arch framing the deep sapphire crystal façade.',
        position: [0.32, 0.25, 0.36],
      },
      {
        id: 'plinth',
        label: 'Bevelled Sapphire Base',
        detail: 'Weighted midnight-sapphire glass base engineered with architectural facets.',
        position: [-0.28, -0.85, 0.36],
      },
    ],
    volumeMl: 100,
    concentration: 'Extrait & Eau de Parfum Study',
    samplePriceMad: 2800,
  },
];

export function getFragranceBySlug(slug: string | undefined): FragranceUniverse | undefined {
  if (!slug) return undefined;
  return FRAGRANCES.find((item) => item.slug === slug);
}
