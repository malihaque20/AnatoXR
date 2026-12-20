// Autoren: Maliha Haque, Meschach Udeze
import { BRAIN_PARTS } from './brain-data.js';
import { AnatomyUIBoard } from './ui-board.js';

AFRAME.registerComponent('anato-controller', {
  init() {
    this.state = {
      screen: 'cards', // 'cards' | 'learning'
      exploded: false,
      labelsVisible: false,
      selectedPart: null
    };

    this.partMeshes = new Map();
    this.labelEntities = new Map();
    this.targetPositions = new Map();

    const uiRootEl = document.querySelector('#ui-root');
    const brainModelEl = document.querySelector('#brain-model');
    const labelsRootEl = document.querySelector('#labels-root');
    const vrEnvEl = document.querySelector('#vr-environment');

    this.uiBoard = new AnatomyUIBoard(uiRootEl.object3D, {
      onSelectCategory: (catId) => {
        if (catId === 'nervous-system') {
          this.state.screen = 'learning';
          this.refreshUI();
        }
      },
      onToggleExplode: () => {
        this.state.exploded = !this.state.exploded;
        this.updateExplodeTargets();
        this.refreshUI();
      },
      onToggleLabels: () => {
        this.state.labelsVisible = !this.state.labelsVisible;
        this.updateLabelsVisibility();
        this.refreshUI();
      },
      onReset: () => {
        this.state.exploded = false;
        this.state.labelsVisible = false;
        this.state.selectedPart = null;
        this.updateExplodeTargets();
        this.updateLabelsVisibility();
        this.refreshUI();
      },
      onBack: () => {
        this.state.screen = 'cards';
        this.state.exploded = false;
        this.state.labelsVisible = false;
        this.state.selectedPart = null;
        this.updateExplodeTargets();
        this.updateLabelsVisibility();
        this.uiBoard.showCategoryCards();
      }
    });

    this.uiBoard.showCategoryCards();

    // Nach Laden des .glb-Modells Sub-Meshes registrieren
    brainModelEl.addEventListener('model-loaded', () => {
      this.registerBrainParts(brainModelEl.getObject3D('mesh'), labelsRootEl);
    });

    // VR- vs. AR-Umgebung anpassen
    this.el.sceneEl.addEventListener('enter-vr', () => {
      const isAR = this.el.sceneEl.is('ar-mode');
      if (vrEnvEl) vrEnvEl.setAttribute('visible', !isAR);
    });

    this.el.sceneEl.addEventListener('exit-vr', () => {
      if (vrEnvEl) vrEnvEl.setAttribute('visible', true);
    });

    // Raycast-Interaktion (Hover & Click auf UI-Buttons und 3D-Teile)
    this.bindPointerEvents();
  },

  registerBrainParts(rootMesh, labelsRootEl) {
    if (!rootMesh) return;

    BRAIN_PARTS.forEach((part) => {
      const found = rootMesh.getObjectByName(part.meshName);
      if (!found) {
        console.warn(`[AnatoXR] Mesh "${part.meshName}" nicht im Modell gefunden.`);
        return;
      }

      this.partMeshes.set(part.id, {
        partData: part,
        mesh: found,
        basePos: found.position.clone()
      });
      this.targetPositions.set(part.id, found.position.clone());

      // Einfaches 3D-Text-Label über dem Bauteil anlegen
      const labelEl = document.createElement('a-text');
      labelEl.setAttribute('value', part.label);
      labelEl.setAttribute('align', 'center');
      labelEl.setAttribute('scale', '0.25 0.25 0.25');
      labelEl.setAttribute('visible', false);
      labelEl.setAttribute(
        'position',
        `${found.position.x + part.labelOffset.x} ${found.position.y + part.labelOffset.y} ${found.position.z + part.labelOffset.z}`
      );
      labelsRootEl.appendChild(labelEl);
      this.labelEntities.set(part.id, labelEl);
    });
  },

  updateExplodeTargets() {
    this.partMeshes.forEach(({ partData, basePos }, id) => {
      const target = basePos.clone();
      if (this.state.exploded) {
        target.x += partData.explodeOffset.x;
        target.y += partData.explodeOffset.y;
        target.z += partData.explodeOffset.z;
      }
      this.targetPositions.set(id, target);
    });
  },

  updateLabelsVisibility() {
    this.labelEntities.forEach((labelEl) => {
      labelEl.setAttribute('visible', this.state.labelsVisible);
    });
  },

  refreshUI() {
    if (this.state.screen === 'cards') {
      this.uiBoard.showCategoryCards();
    } else {
      this.uiBoard.showLearningBoard(this.state);
    }
  },

  findUIButton(object3D) {
    let curr = object3D;
    while (curr) {
      if (curr.userData && curr.userData.isUIButton) return curr;
      curr = curr.parent;
    }
    return null;
  },

  findPartByMesh(object3D) {
    let curr = object3D;
    while (curr) {
      for (const [, entry] of this.partMeshes.entries()) {
        if (entry.mesh === curr) return entry.partData;
      }
      curr = curr.parent;
    }
    return null;
  },

  bindPointerEvents() {
    const scene = this.el.sceneEl;

    scene.addEventListener('raycaster-intersection', (evt) => {
      const hit = evt.detail?.els?.[0];
      if (!hit || !hit.object3D) return;
      const btn = this.findUIButton(hit.object3D);
      if (btn) {
        btn.set({ backgroundColor: new THREE.Color(btn.userData.hoverColor) });
      }
    });

    scene.addEventListener('raycaster-intersection-cleared', () => {
      this.uiBoard.buttons.forEach((btn) => {
        btn.set({ backgroundColor: new THREE.Color(btn.userData.defaultColor) });
      });
    });

    scene.addEventListener('click', (evt) => {
      const intersectedEl = evt.detail?.intersectedEl;
      if (!intersectedEl || !intersectedEl.object3D) return;

      const btn = this.findUIButton(intersectedEl.object3D);
      if (btn && typeof btn.userData.onClick === 'function') {
        btn.userData.onClick();
        return;
      }

      const partData = this.findPartByMesh(intersectedEl.object3D);
      if (partData && this.state.screen === 'learning') {
        this.state.selectedPart = partData;
        this.refreshUI();
      }
    });
  },

  tick(_time, timeDelta) {
    const dt = Math.min((timeDelta || 16) / 1000, 0.05);

    // Sanftes Interpolieren zwischen zusammengesetztem und explodiertem Zustand
    this.partMeshes.forEach(({ mesh }, id) => {
      const target = this.targetPositions.get(id);
      if (target) {
        mesh.position.lerp(target, Math.min(dt * 6, 1));
      }
    });

    this.uiBoard.update();
  }
});