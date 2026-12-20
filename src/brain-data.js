// Autoren: Maliha Haque, Meschach Udeze

export const ORGAN_CATEGORIES = [
  {
    id: 'nervous-system',
    title: 'Nervensystem',
    organName: 'Gehirn',
    subtitle: 'Lappen, Kleinhirn & Hirnstamm',
    available: true
  },
  {
    id: 'future-module',
    title: 'Weitere Organe',
    organName: 'Geplante Erweiterung',
    subtitle: 'Optional nach Priorität',
    available: false
  }
];

// Passe `meshName` exakt an die Namen der Sub-Meshes in deinem .glb-Modell an!
export const BRAIN_PARTS = [
  {
    id: 'frontal',
    meshName: 'Frontal_Lobe',
    label: 'Stirnlappen (Frontallappen)',
    info: 'Steuert Planung, Entscheidungen, Konzentration und motorische Impulse.',
    explodeOffset: { x: 0, y: 0.12, z: 0.35 },
    labelOffset: { x: 0, y: 0.25, z: 0.25 }
  },
  {
    id: 'parietal',
    meshName: 'Parietal_Lobe',
    label: 'Scheitellappen (Parietallappen)',
    info: 'Verarbeitet Berührung, Körperlage, Schmerz und räumliche Orientierung.',
    explodeOffset: { x: 0, y: 0.35, z: -0.05 },
    labelOffset: { x: 0, y: 0.32, z: 0 }
  },
  {
    id: 'temporal',
    meshName: 'Temporal_Lobe',
    label: 'Schläfenlappen (Temporallappen)',
    info: 'Zuständig für Hören, Sprachverständnis, Gedächtnis und Emotionen.',
    explodeOffset: { x: 0.32, y: -0.05, z: 0.05 },
    labelOffset: { x: 0.25, y: 0.12, z: 0.1 }
  },
  {
    id: 'occipital',
    meshName: 'Occipital_Lobe',
    label: 'Hinterhauptslappen (Okzipitallappen)',
    info: 'Hauptzentrum für die Verarbeitung visueller Reize.',
    explodeOffset: { x: 0, y: 0.08, z: -0.35 },
    labelOffset: { x: 0, y: 0.22, z: -0.25 }
  },
  {
    id: 'cerebellum',
    meshName: 'Cerebellum',
    label: 'Kleinhirn',
    info: 'Koordiniert Bewegungsabläufe, Feinmotorik und Gleichgewicht.',
    explodeOffset: { x: 0, y: -0.25, z: -0.28 },
    labelOffset: { x: 0, y: -0.18, z: -0.2 }
  }
];