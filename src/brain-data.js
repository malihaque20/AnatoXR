/*
  Project: AnatoXR – 3D-Anatomy studyboard in VR and AR
  Authors: Maliha Haque (594623), Meschach Udeze (594363)
  Course: Mixed Reality (Winter 2026/27)

  Data definitions and fallback lookup for the 6 brain regions in assets/brain.glb.
  Kept free of Three.js/A-Frame imports so UI and controller can both import it cleanly.
*/

export const BRAIN_ROOT_NAME = 'Brain_Root';
export const CUT_SURFACE_MATERIAL = 'Mat_Cut_Surface';

// Start board organ flashcards (only brain is active for now, others are previews)
export const ORGAN_CARDS = [
  {
    id: 'brain',
    system: 'Nervous System',
    title: 'Brain',
    subtitle: '6 Brain Regions (Active)',
    available: true,
    modelAsset: '#brainModel',
    accentColor: 0x38bdf8,
  },
  {
    id: 'eye',
    system: 'Sensory Organs',
    title: 'Eye',
    subtitle: 'Preview - Planned',
    available: false,
    modelAsset: null,
    accentColor: 0xa78bfa,
  },
  {
    id: 'heart',
    system: 'Cardiovascular',
    title: 'Heart',
    subtitle: 'Preview - Planned',
    available: false,
    modelAsset: null,
    accentColor: 0xf43f5e,
  },
  {
    id: 'lungs',
    system: 'Respiratory System',
    title: 'Lungs',
    subtitle: 'Preview - Planned',
    available: false,
    modelAsset: null,
    accentColor: 0x2dd4bf,
  },
];

// Exploded-view stages (distance in meters applied along each part's normalized explodeDir)
export const EXPLODE_STAGES = [
  { id: 'assembled', label: 'Off', factor: 0.0, distance: 0.0 },
  { id: 'medium', label: 'Stage 1', factor: 0.5, distance: 0.055 },
  { id: 'full', label: 'Stage 2', factor: 1.0, distance: 0.11 },
];

// The 6 brain regions from our concept doc, matched to the exported nodes in assets/brain.glb
export const BRAIN_REGIONS = [
  {
    id: 'frontal_lobe',
    name: 'Frontal Lobe',
    latinName: 'Lobus frontalis',
    groupName: 'Frontal_Lobe',
    nodeNames: ['Frontal_Lobe_Left', 'Frontal_Lobe_Right'],
    materialName: 'Mat_Frontal_Lobe',
    accentColor: 0x38bdf8,
    // Placed outside the lobe bounding box so floating labels never clip into the mesh
    labelOffset: [0.0, 0.16, 0.11],
    description:
      'Controls planning, decision-making, voluntary movement, speech production (Broca area), and personality.',
  },
  {
    id: 'parietal_lobe',
    name: 'Parietal Lobe',
    latinName: 'Lobus parietalis',
    groupName: 'Parietal_Lobe',
    nodeNames: ['Parietal_Lobe_Left', 'Parietal_Lobe_Right'],
    materialName: 'Mat_Parietal_Lobe',
    accentColor: 0xeab308,
    labelOffset: [0.0, 0.13, -0.02],
    description:
      'Processes sensory input such as touch, pain, temperature, and spatial orientation.',
  },
  {
    id: 'temporal_lobe',
    name: 'Temporal Lobe',
    latinName: 'Lobus temporalis',
    groupName: 'Temporal_Lobe',
    nodeNames: ['Temporal_Lobe_Left', 'Temporal_Lobe_Right'],
    materialName: 'Mat_Temporal_Lobe',
    accentColor: 0x22c55e,
    labelOffset: [0.24, -0.02, 0.04],
    description:
      'Handles hearing, language comprehension (Wernicke area), memory formation, and object recognition.',
  },
  {
    id: 'occipital_lobe',
    name: 'Occipital Lobe',
    latinName: 'Lobus occipitalis',
    groupName: 'Occipital_Lobe',
    nodeNames: ['Occipital_Lobe_Left', 'Occipital_Lobe_Right'],
    materialName: 'Mat_Occipital_Lobe',
    accentColor: 0xef4444,
    labelOffset: [0.0, 0.06, -0.14],
    description:
      'Primary visual center of the brain: processes colors, shapes, motion, and visual patterns.',
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    latinName: 'Cerebellum',
    groupName: 'Cerebellum',
    nodeNames: ['Cerebellum'],
    materialName: 'Mat_Cerebellum',
    accentColor: 0xd97706,
    labelOffset: [0.0, -0.09, -0.1],
    description:
      'Coordinates fine motor control, balance, posture, and smooth movement sequences.',
  },
  {
    id: 'brainstem',
    name: 'Brainstem',
    latinName: 'Truncus encephali',
    groupName: 'Brainstem',
    nodeNames: ['Brainstem'],
    materialName: 'Mat_Brainstem',
    accentColor: 0xf97316,
    labelOffset: [0.0, -0.18, 0.08],
    description:
      'Regulates vital basic functions such as breathing, heart rate, blood pressure, and reflexes.',
  },
];

export const BRAIN_REGIONS_BY_ID = Object.fromEntries(
  BRAIN_REGIONS.map((region) => [region.id, region])
);

// Fallback metadata for all 10 GLB nodes in case glTF extras are missing on a re-export.
// Node keys match the exact names in assets/brain.glb.
export const BRAIN_PART_FALLBACKS = {
  Frontal_Lobe_Left: {
    regionId: 'frontal_lobe',
    side: 'left',
    explodeDir: [0.4343, 0.3892, 0.8124],
    explodeScale: 1.0,
  },
  Frontal_Lobe_Right: {
    regionId: 'frontal_lobe',
    side: 'right',
    explodeDir: [-0.4343, 0.3892, 0.8124],
    explodeScale: 1.0,
  },
  Parietal_Lobe_Left: {
    regionId: 'parietal_lobe',
    side: 'left',
    explodeDir: [0.5331, 0.7355, -0.4181],
    explodeScale: 1.0,
  },
  Parietal_Lobe_Right: {
    regionId: 'parietal_lobe',
    side: 'right',
    explodeDir: [-0.5331, 0.7355, -0.4181],
    explodeScale: 1.0,
  },
  Temporal_Lobe_Left: {
    regionId: 'temporal_lobe',
    side: 'left',
    explodeDir: [0.9529, -0.2668, -0.1441],
    explodeScale: 1.0,
  },
  Temporal_Lobe_Right: {
    regionId: 'temporal_lobe',
    side: 'right',
    explodeDir: [-0.9529, -0.2668, -0.1441],
    explodeScale: 1.0,
  },
  Occipital_Lobe_Left: {
    regionId: 'occipital_lobe',
    side: 'left',
    explodeDir: [0.5049, -0.0617, -0.861],
    explodeScale: 1.0,
  },
  Occipital_Lobe_Right: {
    regionId: 'occipital_lobe',
    side: 'right',
    explodeDir: [-0.5049, -0.0617, -0.861],
    explodeScale: 1.0,
  },
  Cerebellum: {
    regionId: 'cerebellum',
    side: 'center',
    explodeDir: [-0.0552, -0.6515, -0.7566],
    explodeScale: 1.0,
  },
  Brainstem: {
    regionId: 'brainstem',
    side: 'center',
    explodeDir: [0.0, -1.0, 0.0],
    // Keep the brainstem closer to the center as visual anchor
    explodeScale: 0.45,
  },
};

export function getBrainRegionById(regionId) {
  return BRAIN_REGIONS_BY_ID[regionId] || null;
}

// Convert userData.explodeDir into a unit-length [x, y, z] array
function parseExplodeDir(raw) {
  if (!raw || raw.length !== 3) return null;
  const x = Number(raw[0]);
  const y = Number(raw[1]);
  const z = Number(raw[2]);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return null;

  const len = Math.hypot(x, y, z);
  if (len < 1e-6) return [0, 0, 0];
  return [x / len, y / len, z / len];
}

// Walk up from any hit child mesh to the actual part node (Group for lobes, Mesh for cerebellum/brainstem)
export function findBrainPartNode(object3D) {
  let current = object3D;
  while (current) {
    if (current.userData?.explodeDir || BRAIN_PART_FALLBACKS[current.name]) {
      return current;
    }
    current = current.parent;
  }
  return null;
}

// Merge glTF userData (preferred) with our fallback tables so controller/UI always get complete info
export function resolvePartMetadata(object3D) {
  const node = findBrainPartNode(object3D);
  if (!node) return null;

  const fallback = BRAIN_PART_FALLBACKS[node.name] || null;
  const userData = node.userData || {};

  const regionId = userData.regionId || fallback?.regionId || null;
  if (!regionId) return null;

  const region = getBrainRegionById(regionId);
  const explodeDir = parseExplodeDir(userData.explodeDir) || fallback?.explodeDir || [0, 0, 0];

  return {
    node,
    name: node.name,
    regionId,
    regionName: userData.regionName || region?.name || node.name,
    latinName: userData.latinName || region?.latinName || '',
    description: region?.description || '',
    accentColor: region?.accentColor ?? 0x38bdf8,
    materialName: region?.materialName || null,
    labelOffset: region?.labelOffset || [0, 0.1, 0],
    side: fallback?.side || 'center',
    explodeDir,
    explodeScale: fallback?.explodeScale ?? 1.0,
  };
}

// Collect all 10 interactive parts under Brain_Root along with all nested renderable meshes
export function collectBrainParts(modelRoot) {
  if (!modelRoot) return [];
  const root = modelRoot.getObjectByName?.(BRAIN_ROOT_NAME) || modelRoot;
  const parts = [];
  const seen = new Set();

  root.traverse((obj) => {
    if (!obj.userData?.explodeDir && !BRAIN_PART_FALLBACKS[obj.name]) return;
    if (seen.has(obj)) return;
    seen.add(obj);

    const meta = resolvePartMetadata(obj);
    if (!meta) return;

    // Traverse instead of direct children only so deeper nested child meshes are also caught
    const meshes = [];
    obj.traverse((child) => {
      if (child.isMesh) meshes.push(child);
    });

    parts.push({ ...meta, meshes });
  });

  return parts;
}
