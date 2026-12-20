/*
  Project: AnatoXR – 3D-Anatomy studyboard in VR and AR
  Authors: Maliha Haque (594623), Meschach Udeze (594363)
  Course: Mixed Reality (Winter 2026/27)

  Re-exports A-Frame's global THREE so three-mesh-ui and our own modules
  share the exact same Three.js instance instead of loading a second copy.
*/

const THREE = window.THREE;

if (!THREE) {
  throw new Error('window.THREE is missing – make sure A-Frame loads before ES modules.');
}

// exports needed by three-mesh-ui@6.5.4
export const {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  FileLoader,
  LinearFilter,
  Mesh,
  Object3D,
  Plane,
  PlaneGeometry,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  Vector3,
  // extra classes we use in ui-board.js and anato-controller.js
  Box3,
  DoubleSide,
  Euler,
  Group,
  Matrix4,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  Raycaster,
  SRGBColorSpace,
} = THREE;

export default THREE;
