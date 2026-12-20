// Autoren: Maliha Haque, Meschach Udeze
import * as ThreeMeshUI from 'three-mesh-ui';
import { ORGAN_CATEGORIES } from './brain-data.js';

export class AnatomyUIBoard {
  constructor(containerObject3D, callbacks) {
    this.root = containerObject3D;
    this.callbacks = callbacks; // { onSelectCategory, onToggleExplode, onToggleLabels, onReset, onBack }
    this.mainPanel = null;
    this.infoPanel = null;
    this.buttons = [];
  }

  clear() {
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }
    this.buttons = [];
    this.mainPanel = null;
    this.infoPanel = null;
  }

  createButton(labelText, onClick) {
    const button = new ThreeMeshUI.Block({
      width: 0.42,
      height: 0.09,
      margin: 0.015,
      padding: 0.015,
      borderRadius: 0.02,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: new THREE.Color(0x2b3a4e),
      backgroundOpacity: 0.95
    });

    const text = new ThreeMeshUI.Text({
      content: labelText,
      fontSize: 0.032,
      color: new THREE.Color(0xffffff)
    });

    button.add(text);

    // Interaktions-Metadaten für Raycasting im Controller
    button.userData.isUIButton = true;
    button.userData.defaultColor = 0x2b3a4e;
    button.userData.hoverColor = 0x3f5d80;
    button.userData.onClick = onClick;

    this.buttons.push(button);
    return button;
  }

  // Ebene 1: Karteikarten-Ansicht
  showCategoryCards() {
    this.clear();

    const board = new ThreeMeshUI.Block({
      width: 1.05,
      height: 0.65,
      padding: 0.04,
      borderRadius: 0.03,
      backgroundColor: new THREE.Color(0x111722),
      backgroundOpacity: 0.9,
      flexDirection: 'column',
      justifyContent: 'space-around',
      alignItems: 'center'
    });

    const title = new ThreeMeshUI.Text({
      content: 'Anatomie-Kategorien (Karteikarten)',
      fontSize: 0.042,
      color: new THREE.Color(0xf0f4f8)
    });
    board.add(title);

    const row = new ThreeMeshUI.Block({
      width: 0.95,
      height: 0.42,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundOpacity: 0
    });

    ORGAN_CATEGORIES.forEach((cat) => {
      const card = new ThreeMeshUI.Block({
        width: 0.42,
        height: 0.36,
        padding: 0.025,
        borderRadius: 0.025,
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: new THREE.Color(cat.available ? 0x1e2d40 : 0x181e28),
        backgroundOpacity: 0.95
      });

      const header = new ThreeMeshUI.Text({
        content: `${cat.title}\n${cat.organName}\n`,
        fontSize: 0.034,
        color: new THREE.Color(cat.available ? 0x7dd3fc : 0x94a3b8)
      });

      const desc = new ThreeMeshUI.Text({
        content: cat.subtitle,
        fontSize: 0.025,
        color: new THREE.Color(0xe2e8f0)
      });

      card.add(header, desc);

      if (cat.available) {
        card.userData.isUIButton = true;
        card.userData.defaultColor = 0x1e2d40;
        card.userData.hoverColor = 0x2c4766;
        card.userData.onClick = () => this.callbacks.onSelectCategory(cat.id);
        this.buttons.push(card);
      }

      row.add(card);
    });

    board.add(row);
    this.mainPanel = board;
    this.root.add(board);
  }

  // Ebene 2: Lernmodus mit Explosions- & Label-Steuerung + Info-Karte
  showLearningBoard(state) {
    this.clear();

    const panel = new ThreeMeshUI.Block({
      width: 0.98,
      height: 0.78,
      padding: 0.035,
      borderRadius: 0.03,
      backgroundColor: new THREE.Color(0x111722),
      backgroundOpacity: 0.92,
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center'
    });

    const heading = new ThreeMeshUI.Text({
      content: 'Lernmodus: Gehirn\n',
      fontSize: 0.04,
      color: new THREE.Color(0x7dd3fc)
    });
    panel.add(heading);

    // Steuerungs-Buttons
    const controls = new ThreeMeshUI.Block({
      width: 0.9,
      height: 0.24,
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      backgroundOpacity: 0
    });

    const explodeBtn = this.createButton(
      state.exploded ? 'Zusammensetzen' : 'Auseinanderziehen',
      () => this.callbacks.onToggleExplode()
    );

    const labelsBtn = this.createButton(
      state.labelsVisible ? 'Namen ausblenden' : 'Namen einblenden',
      () => this.callbacks.onToggleLabels()
    );

    const resetBtn = this.createButton('Reset', () => this.callbacks.onReset());
    const backBtn = this.createButton('Zurück zu Karten', () => this.callbacks.onBack());

    controls.add(explodeBtn, labelsBtn, resetBtn, backBtn);
    panel.add(controls);

    // Info-Karte für das ausgewählte Organteil
    this.infoPanel = new ThreeMeshUI.Block({
      width: 0.9,
      height: 0.34,
      padding: 0.025,
      borderRadius: 0.02,
      flexDirection: 'column',
      backgroundColor: new THREE.Color(0x1b2636),
      backgroundOpacity: 0.95
    });

    const infoTitle = new ThreeMeshUI.Text({
      content: state.selectedPart ? `${state.selectedPart.label}\n` : 'Kein Teil ausgewählt\n',
      fontSize: 0.032,
      color: new THREE.Color(0xf8fafc)
    });

    const infoBody = new ThreeMeshUI.Text({
      content: state.selectedPart
        ? state.selectedPart.info
        : 'Klicke auf einen Gehirnbereich, um Namen und Funktion anzuzeigen.',
      fontSize: 0.026,
      color: new THREE.Color(0xcbd5e1)
    });

    this.infoPanel.add(infoTitle, infoBody);
    panel.add(this.infoPanel);

    this.mainPanel = panel;
    this.root.add(panel);
  }

  update() {
    ThreeMeshUI.update();
  }
}