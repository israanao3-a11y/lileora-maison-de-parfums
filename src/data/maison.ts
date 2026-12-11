export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', path: '/' },
  { label: 'OUR STORY', path: '/story' },
  { label: 'THE COLLECTION', path: '/collection' },
  { label: 'MOROCCAN HERITAGE', path: '/heritage' },
  { label: 'THE ART OF PERFUMERY', path: '/perfumery' },
  { label: 'CONTACT', path: '/contact' },
];

export interface HeritagePillar {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  description: string;
  architecturalNote: string;
}

export const HERITAGE_PILLARS: HeritagePillar[] = [
  {
    id: 'arches',
    roman: 'I',
    title: 'Andalusian & Moroccan Arches',
    subtitle: 'Thresholds of Light & Shadow',
    description:
      'Rather than ornament, the pointed Moroccan arch acts as a lens—framing sky, stillness, and proportion. Our flacon silhouettes and editorial frames borrow this architectural tension between upward lift and grounded weight.',
    architecturalNote: 'Proportion & negative space over surface decoration',
  },
  {
    id: 'riad',
    roman: 'II',
    title: 'The Quiet Riad Sanctuary',
    subtitle: 'Interior Worlds Concealed from the Street',
    description:
      'A Moroccan riad reveals nothing at its threshold and everything within. LILÉORA follows the same cadence: austere outer restraint opening into luminous, deeply personal sensory worlds.',
    architecturalNote: 'Inward intimacy & courtyard microclimate',
  },
  {
    id: 'craft',
    roman: 'III',
    title: 'Carved Plaster, Cedar & Brass',
    subtitle: 'Tactile Discipline',
    description:
      'From hand-carved gebs plaster in Fez to brushed antique brass and matte glazed zellige, Moroccan craft honors geometry and patience. Every cap weight, box bevel, and glass ridge echoes that human touch.',
    architecturalNote: 'Honed limestone, warm brass & mineral clarity',
  },
];

export interface PerfumeryPrinciple {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const PERFUMERY_PRINCIPLES: PerfumeryPrinciple[] = [
  {
    number: '01',
    title: 'Narrative Before Formula',
    description:
      'Each LILÉORA creation begins as an atmospheric dossier—light quality, stone temperature, time of day, and emotional stillness—before a single raw material is placed on the perfumer’s organ.',
    detail: 'Concept-led olfactory architecture',
  },
  {
    number: '02',
    title: 'Unrushed Maceration',
    description:
      'Time is treated as an invisible raw material. Compositions are conceived for quiet evolution on skin, allowing top luminosity, floral or resinous hearts, and mineral bases to converse seamlessly.',
    detail: 'Patient maturation & skin-first sillage',
  },
  {
    number: '03',
    title: 'Modular Formulation Archive',
    description:
      'As the Maison refines each trial ahead of official release, our digital architecture maintains live, editable olfactory note chambers so verified botanical and resinous compositions can be published directly.',
    detail: 'Transparent pre-launch atelier archive',
  },
];

export const MAISON_SAMPLE_INFO = {
  statusNotice:
    'Maison LILÉORA Digital Preview — Conceptual Collection Showcase. Not yet officially launched; sample salon coordinates and allocation inquiries are illustrative.',
  salonAddress: 'Quartier Hivernage — Sample Salon Concept, Marrakech, Morocco',
  atelierEmail: 'concierge@lileora-sample.ma',
  hours: 'By Private Appointment (Illustrative Preview)',
};
