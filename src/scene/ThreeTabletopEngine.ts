import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { GameId } from '../features/games/registry';
import type { GraphicsTier, ThemeMode } from '../store/useAppStore';
import { CAROUSEL_GLANCE_TARGETS, POV_STATIONS, type CameraPovId } from './povConfig';
import {
  buildProceduralCardDeck,
  buildProceduralFateDie,
  buildProceduralLoungeTable,
  buildProceduralRevolver,
  createMaterialBank,
  updateMaterialBankTheme,
  type SceneMaterialBank,
} from './proceduralProps';
import type { InteractivePropId } from './sceneTriggers';

// Dedicated separate table positions in the 18.4m x 15.6m 7-table grand lounge room
const TABLE_SPILL_POS = new THREE.Vector3(-4.98, 0.795, 0.68);
const TABLE_SPILL_DECK_POS = new THREE.Vector3(-5.46, 0.795, 0.5);
const TABLE_GUN_DECK_POS = new THREE.Vector3(0.0, 0.795, -2.28);
const TABLE_GUN_REVOLVER_REST = new THREE.Vector3(0.0, 0.808, -1.74);
const TABLE_GUN_REVOLVER_TILT = new THREE.Vector3(0.0, 1.38, -1.36);
const TABLE_GUN_REVOLVER_HEAD = new THREE.Vector3(0.0, 1.5, -1.08);
const TABLE_TALK_DECK_POS = new THREE.Vector3(5.2, 0.795, 0.6);
const GUN_DEAL_LANDING_Z = -2.18;

interface MenuTableZone {
  gameId: GameId;
  hitMesh: THREE.Mesh;
  ring: THREE.LineLoop;
  ringMat: THREE.LineBasicMaterial;
  sheen: THREE.Mesh;
  sheenMat: THREE.MeshBasicMaterial;
}

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export class ThreeTabletopEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private mats: SceneMaterialBank;
  private loader = new GLTFLoader();
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();

  private roomGroup = new THREE.Group();
  private menuHighlightsGroup = new THREE.Group();
  private menuTableZones: MenuTableZone[] = [];
  private hoveredMenuGame: GameId | null = null;
  private onMenuTableClick: ((gameId: GameId) => void) | null = null;

  private dieGroup = new THREE.Group();
  private spillDeckGroup = new THREE.Group();
  private spillSpinCard: THREE.Mesh;
  private gunDeckGroup = new THREE.Group();
  private dealCardA: THREE.Mesh;
  private dealCardB: THREE.Mesh;
  private revolverGroup = new THREE.Group();
  private smokeRings: THREE.Mesh[] = [];
  private talkDeckGroup = new THREE.Group();
  private talkDrawCard: THREE.Mesh;

  private outlineMat: THREE.LineBasicMaterial;
  private outlineHoverMat: THREE.LineBasicMaterial;
  private smokeMat: THREE.MeshBasicMaterial;
  private propOutlines = new Map<InteractivePropId, THREE.LineSegments[]>();
  private interactiveProps = new Set<InteractivePropId>();
  private hoveredProp: InteractivePropId | null = null;
  private onPropClick: ((prop: InteractivePropId) => void) | null = null;

  private currentPov: CameraPovId = 'menu';
  private glanceGameId: GameId = 'spill_or_thrill';
  private graphicsTier: GraphicsTier = 'lite';
  private lowMotion = false;
  private theme: ThemeMode = 'light';

  private hemiLight: THREE.HemisphereLight | null = null;
  private sunLight: THREE.DirectionalLight | null = null;

  // Smooth timed Bezier camera walk state
  private camPos = new THREE.Vector3(0, 2.5, 6.45);
  private camTarget = new THREE.Vector3(0, 0.9, -2.2);
  private camFromPos = new THREE.Vector3(0, 2.5, 6.45);
  private camMidPos = new THREE.Vector3(0, 2.65, 2.8);
  private camToPos = new THREE.Vector3(0, 2.5, 6.45);
  private camFromTarget = new THREE.Vector3(0, 0.9, -2.2);
  private camToTarget = new THREE.Vector3(0, 0.9, -2.2);
  private camFromFov = 54;
  private camToFov = 54;
  private camTweenElapsed = 1;
  private camTweenDuration = 1;

  private rafId: number | null = null;
  private isPaused = false;
  private disposed = false;
  private clock = new THREE.Clock();

  // Expressive physical prop animation states
  private dieAnimTime = -1;
  private dieResult: 'truth' | 'dare' = 'truth';
  private spillSpinTime = -1;
  private dealATime = -1;
  private dealBTime = -1;
  private dealADealt = false;
  private dealBDealt = false;
  private talkDrawTime = -1;

  // Revolver lift/aim + recoil + smoke rings state
  private revolverAimed = false;
  private revolverAimBlend = 0; // 0 = resting on brass tray, 1 = lifted upright aimed
  private revolverShotTime = -1;

  constructor(container: HTMLElement) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 60);
    this.mats = createMaterialBank();
    this.outlineMat = new THREE.LineBasicMaterial({
      color: 0x2b221d,
      transparent: true,
      opacity: 0.78,
    });
    this.outlineHoverMat = new THREE.LineBasicMaterial({
      color: 0xa84a35,
      transparent: true,
      opacity: 0.98,
    });
    this.smokeMat = new THREE.MeshBasicMaterial({
      color: 0xeae0d3,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    // Dedicated animated card meshes (zero textures, warm ivory cardstock)
    const cardGeo = new THREE.BoxGeometry(0.46, 0.016, 0.66);
    this.spillSpinCard = new THREE.Mesh(cardGeo, this.mats.primaryAccent);
    this.spillSpinCard.visible = false;

    this.dealCardA = new THREE.Mesh(cardGeo, this.mats.cardIvory);
    this.dealCardB = new THREE.Mesh(cardGeo, this.mats.cardIvory);
    this.talkDrawCard = new THREE.Mesh(cardGeo, this.mats.cardIvory);

    this.setupLights();
    this.setupPropMounts();
    this.setupMenuTableHighlights();
    this.initRenderer();
    this.startCameraTransition(true);
    this.loadGlbAssets();

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('click', this.handleWindowClick);
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.startLoop();
  }

  private setupLights(): void {
    this.hemiLight = new THREE.HemisphereLight(0xfff1dc, 0x4b3b32, 1.25);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffcf99, 1.55);
    this.sunLight.position.set(5.5, 6.2, 4.0);
    this.scene.add(this.sunLight);

    const fill = new THREE.DirectionalLight(0xa3bac7, 0.48);
    fill.position.set(-5.2, 3.2, 4.0);
    this.scene.add(fill);
  }

  private setupPropMounts(): void {
    // Fallback room geometry while lounge_room.glb loads
    const fallbackRoom = buildProceduralLoungeTable(this.mats);
    fallbackRoom.position.set(0, 0.78, -2.2);
    this.roomGroup.add(fallbackRoom);
    this.scene.add(this.roomGroup);

    // Zone 1 (West Front): Spill or Thrill Table — Palm-Sized 6-Sided S/T Die + Decorative Card Deck
    this.dieGroup.position.copy(TABLE_SPILL_POS);
    this.dieGroup.scale.setScalar(0.62);
    this.dieGroup.userData.propId = 'die';
    this.dieGroup.add(buildProceduralFateDie(this.mats));
    this.scene.add(this.dieGroup);

    this.spillDeckGroup.position.copy(TABLE_SPILL_DECK_POS);
    this.spillDeckGroup.rotation.set(0, 0.24, 0);
    this.spillDeckGroup.scale.setScalar(0.86);
    this.spillDeckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.spillDeckGroup);

    this.spillSpinCard.position.set(TABLE_SPILL_POS.x, TABLE_SPILL_POS.y + 0.35, TABLE_SPILL_POS.z);
    this.scene.add(this.spillSpinCard);

    // Zone 2 (Far North): Would You Rather Table — Center Deck + Deal Cards A/B + Revolver
    this.gunDeckGroup.position.copy(TABLE_GUN_DECK_POS);
    this.gunDeckGroup.userData.propId = 'gun_deck';
    this.gunDeckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.gunDeckGroup);

    this.dealCardA.position.set(TABLE_GUN_DECK_POS.x, TABLE_GUN_DECK_POS.y + 0.17, TABLE_GUN_DECK_POS.z);
    this.dealCardB.position.set(TABLE_GUN_DECK_POS.x, TABLE_GUN_DECK_POS.y + 0.16, TABLE_GUN_DECK_POS.z);
    this.scene.add(this.dealCardA, this.dealCardB);

    this.revolverGroup.position.copy(TABLE_GUN_REVOLVER_REST);
    this.revolverGroup.rotation.set(0, -0.22, 0);
    this.revolverGroup.userData.propId = 'revolver';
    this.revolverGroup.add(buildProceduralRevolver(this.mats));
    this.scene.add(this.revolverGroup);

    // Stylized low-poly smoke rings (pure geometry, zero raster textures)
    for (let i = 0; i < 2; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 18), this.smokeMat);
      ring.visible = false;
      this.smokeRings.push(ring);
      this.scene.add(ring);
    }

    // Zone 3 (Far East): Talkative Table — Center Deck + Draw Card
    this.talkDeckGroup.position.copy(TABLE_TALK_DECK_POS);
    this.talkDeckGroup.userData.propId = 'talk_deck';
    this.talkDeckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.talkDeckGroup);

    this.talkDrawCard.position.set(
      TABLE_TALK_DECK_POS.x,
      TABLE_TALK_DECK_POS.y + 0.17,
      TABLE_TALK_DECK_POS.z,
    );
    this.scene.add(this.talkDrawCard);

    this.rebuildOutlines('die', this.dieGroup);
    this.rebuildOutlines('gun_deck', this.gunDeckGroup);
    this.rebuildOutlines('revolver', this.revolverGroup);
    this.rebuildOutlines('talk_deck', this.talkDeckGroup);
  }

  private setupMenuTableHighlights(): void {
    const specs: Array<
      | { gameId: GameId; shape: 'poly'; x: number; z: number; r: number; segs: number }
      | { gameId: GameId; shape: 'rect'; x: number; z: number; w: number; d: number }
    > = [
      { gameId: 'spill_or_thrill', shape: 'poly', x: -5.2, z: 0.6, r: 1.24, segs: 8 },
      { gameId: 'gun_to_your_head', shape: 'rect', x: 0.0, z: -2.2, w: 2.82, d: 1.68 },
      { gameId: 'talkative', shape: 'poly', x: 5.2, z: 0.6, r: 1.2, segs: 10 },
      { gameId: 'quest_me', shape: 'poly', x: -6.0, z: -4.4, r: 1.18, segs: 6 },
      { gameId: 'undercover', shape: 'rect', x: -2.5, z: -6.2, w: 1.96, d: 1.3 },
      { gameId: 'werewolf', shape: 'poly', x: 2.5, z: -6.2, r: 1.22, segs: 8 },
      { gameId: 'charades', shape: 'rect', x: 5.55, z: -4.4, w: 1.42, d: 1.26 },
    ];

    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    for (const s of specs) {
      let hitGeo: THREE.BufferGeometry;
      let sheenGeo: THREE.BufferGeometry;
      let ringPts: THREE.Vector3[];

      if (s.shape === 'poly') {
        hitGeo = new THREE.CylinderGeometry(s.r * 1.12, s.r * 1.12, 0.9, s.segs);
        sheenGeo = new THREE.CircleGeometry(s.r, s.segs);
        sheenGeo.rotateX(-Math.PI / 2);
        ringPts = Array.from({ length: s.segs }, (_, i) => {
          const a = (i / s.segs) * Math.PI * 2 + Math.PI / s.segs;
          return new THREE.Vector3(Math.cos(a) * s.r, 0, Math.sin(a) * s.r);
        });
      } else {
        hitGeo = new THREE.BoxGeometry(s.w * 1.08, 0.9, s.d * 1.08);
        sheenGeo = new THREE.PlaneGeometry(s.w, s.d);
        sheenGeo.rotateX(-Math.PI / 2);
        const hw = s.w / 2;
        const hd = s.d / 2;
        ringPts = [
          new THREE.Vector3(-hw, 0, -hd),
          new THREE.Vector3(hw, 0, -hd),
          new THREE.Vector3(hw, 0, hd),
          new THREE.Vector3(-hw, 0, hd),
        ];
      }

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.set(s.x, 0.55, s.z);
      hitMesh.userData.menuGameId = s.gameId;

      const sheenMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      });
      const sheen = new THREE.Mesh(sheenGeo, sheenMat);
      sheen.position.set(s.x, 0.796, s.z);
      sheen.raycast = () => {};

      const ringMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.34,
      });
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
      const ring = new THREE.LineLoop(ringGeo, ringMat);
      ring.position.set(s.x, 0.802, s.z);
      ring.raycast = () => {};

      this.menuHighlightsGroup.add(hitMesh, sheen, ring);
      this.menuTableZones.push({
        gameId: s.gameId,
        hitMesh,
        ring,
        ringMat,
        sheen,
        sheenMat,
      });
    }

    this.scene.add(this.menuHighlightsGroup);
    this.refreshMenuHighlights();
  }

  private refreshMenuHighlights(): void {
    const visible = this.currentPov === 'menu';
    this.menuHighlightsGroup.visible = visible;
    if (!visible) return;
    for (const z of this.menuTableZones) {
      const hovered = this.hoveredMenuGame === z.gameId;
      const focused = this.glanceGameId === z.gameId;
      z.ringMat.opacity = hovered ? 0.94 : focused ? 0.72 : 0.3;
      z.sheenMat.opacity = hovered ? 0.2 : focused ? 0.1 : 0.025;
    }
  }

  private rebuildOutlines(propId: InteractivePropId, group: THREE.Group): void {
    const existing = this.propOutlines.get(propId) ?? [];
    for (const line of existing) {
      line.parent?.remove(line);
      line.geometry.dispose();
    }

    const lines: THREE.LineSegments[] = [];
    group.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.userData.propId = propId;
      const edges = new THREE.EdgesGeometry(child.geometry, 26);
      const line = new THREE.LineSegments(edges, this.outlineMat);
      line.scale.setScalar(1.016);
      line.visible = this.interactiveProps.has(propId);
      line.raycast = () => {};
      child.add(line);
      lines.push(line);
    });
    this.propOutlines.set(propId, lines);
  }

  private initRenderer(): void {
    if (this.graphicsTier === '2d') return;
    try {
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      this.renderer = renderer;
      this.container.appendChild(renderer.domElement);
      this.handleResize();
      this.syncSceneBackground();
    } catch {
      this.renderer = null;
    }
  }

  private loadGlbAssets(): void {
    const base = import.meta.env.BASE_URL || '/';
    const loadMount = (file: string, mount: THREE.Group, propId?: InteractivePropId) => {
      this.loader.load(
        `${base}models/${file}`,
        (gltf) => {
          if (this.disposed) return;
          mount.clear();
          this.rebindThemeMaterials(gltf.scene);
          mount.add(gltf.scene);
          if (propId) {
            this.rebuildOutlines(propId, mount);
          }
        },
        undefined,
        (err) => {
          console.error(`[Temenin 3D] Failed to load ${file}:`, err);
        },
      );
    };

    loadMount('lounge_room.glb', this.roomGroup);
    loadMount('fate_die.glb', this.dieGroup, 'die');
    loadMount('card_deck.glb', this.spillDeckGroup);
    loadMount('card_deck.glb', this.gunDeckGroup, 'gun_deck');
    loadMount('revolver_prop.glb', this.revolverGroup, 'revolver');
    loadMount('card_deck.glb', this.talkDeckGroup, 'talk_deck');
  }

  private rebindThemeMaterials(root: THREE.Object3D): void {
    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (!child.geometry.getAttribute('normal')) {
        child.geometry.computeVertexNormals();
      }
      const applyMat = (mat: THREE.Material): THREE.Material => {
        const name = (mat.name || child.name || '').toLowerCase();
        if (name.includes('primary') || name.includes('accent_a')) return this.mats.primaryAccent;
        if (name.includes('secondary') || name.includes('accent_b')) return this.mats.secondaryAccent;
        if (name.includes('felt')) return this.mats.felt;
        if (name.includes('ivory') || name.includes('card')) return this.mats.cardIvory;
        if (name.includes('brass')) return this.mats.brassMatte;
        if (name.includes('slate') || name.includes('metal')) return this.mats.metalSlate;
        if (name.includes('lamp')) return this.mats.lampGlow;
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.flatShading = true;
        }
        return mat;
      };

      if (Array.isArray(child.material)) {
        child.material = child.material.map(applyMat);
      } else if (child.material) {
        child.material = applyMat(child.material);
      }
    });
  }

  private syncSceneBackground(): void {
    const bgHex = this.theme === 'light' ? 0xf5ece2 : 0x1e1917;
    this.scene.background = new THREE.Color(bgHex);
    this.scene.fog = new THREE.Fog(bgHex, 19.0, 40);
    this.outlineMat.color.setHex(this.theme === 'light' ? 0x2b221d : 0xf2e9df);
    this.outlineHoverMat.color.setHex(this.theme === 'light' ? 0xa84a35 : 0xdc937b);
    this.smokeMat.color.setHex(this.theme === 'light' ? 0xe6d9c8 : 0xbfb1a4);
    if (this.hemiLight) {
      this.hemiLight.intensity = this.theme === 'light' ? 1.25 : 0.72;
    }
    if (this.sunLight) {
      this.sunLight.intensity = this.theme === 'light' ? 1.55 : 0.92;
    }
  }

  public syncTheme(theme: ThemeMode, colorBlind: boolean): void {
    this.theme = theme;
    updateMaterialBankTheme(this.mats, theme, colorBlind);
    this.syncSceneBackground();
  }

  public setLowMotion(lowMotion: boolean): void {
    this.lowMotion = lowMotion;
    if (lowMotion) {
      this.startCameraTransition(true);
    }
  }

  public setGraphicsTier(tier: GraphicsTier): void {
    if (this.graphicsTier === tier) return;
    this.graphicsTier = tier;
    if (tier === '2d') {
      this.destroyRenderer();
      return;
    }
    if (!this.renderer) {
      this.initRenderer();
    } else {
      this.handleResize();
    }
  }

  public setPov(pov: CameraPovId): void {
    if (this.currentPov === pov) return;
    this.currentPov = pov;
    if (pov !== 'menu' && this.hoveredMenuGame) {
      this.hoveredMenuGame = null;
      document.body.style.cursor = '';
    }
    this.refreshMenuHighlights();
    this.startCameraTransition(this.lowMotion, 1.15);
  }

  public setCarouselGlance(gameId: GameId): void {
    if (this.glanceGameId === gameId) return;
    this.glanceGameId = gameId;
    this.refreshMenuHighlights();
    if (this.currentPov === 'menu') {
      this.startCameraTransition(this.lowMotion, 0.5);
    }
  }

  public setMenuTableClickHandler(handler: ((gameId: GameId) => void) | null): void {
    this.onMenuTableClick = handler;
  }

  public setInteractiveProps(props: InteractivePropId[]): void {
    this.interactiveProps = new Set(props);
    for (const [id, lines] of this.propOutlines.entries()) {
      const active = this.interactiveProps.has(id);
      for (const line of lines) {
        line.visible = active;
        line.material = this.hoveredProp === id ? this.outlineHoverMat : this.outlineMat;
      }
    }
    if (!this.hoveredProp || !this.interactiveProps.has(this.hoveredProp)) {
      this.hoveredProp = null;
      document.body.style.cursor = '';
    }
  }

  public setPropClickHandler(handler: ((prop: InteractivePropId) => void) | null): void {
    this.onPropClick = handler;
  }

  private startCameraTransition(snap: boolean, duration = 1.1): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const isPortrait = h > w;
    const pose = isPortrait
      ? POV_STATIONS[this.currentPov].portrait
      : POV_STATIONS[this.currentPov].landscape;

    const destPos = new THREE.Vector3(...pose.position);
    const destLook =
      this.currentPov === 'menu'
        ? new THREE.Vector3(...(CAROUSEL_GLANCE_TARGETS[this.glanceGameId] ?? pose.target))
        : new THREE.Vector3(...pose.target);

    if (snap) {
      this.camPos.copy(destPos);
      this.camTarget.copy(destLook);
      this.camFromPos.copy(destPos);
      this.camMidPos.copy(destPos);
      this.camToPos.copy(destPos);
      this.camFromTarget.copy(destLook);
      this.camToTarget.copy(destLook);
      this.camFromFov = pose.fov;
      this.camToFov = pose.fov;
      this.camTweenElapsed = 1;
      this.camTweenDuration = 1;

      this.camera.fov = pose.fov;
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camTarget);
      this.camera.updateProjectionMatrix();
      return;
    }

    this.camFromPos.copy(this.camPos);
    this.camToPos.copy(destPos);
    // Curved walkway Bezier waypoint through center lounge with subtle walking height lift
    this.camMidPos.copy(this.camFromPos).lerp(this.camToPos, 0.5);
    const dist = this.camFromPos.distanceTo(this.camToPos);
    if (dist > 1.5) {
      this.camMidPos.y += Math.min(0.65, dist * 0.08);
      this.camMidPos.z += 0.45;
    }

    this.camFromTarget.copy(this.camTarget);
    this.camToTarget.copy(destLook);
    this.camFromFov = this.camera.fov;
    this.camToFov = pose.fov;
    this.camTweenElapsed = 0;
    this.camTweenDuration = Math.max(0.25, duration);
  }

  public triggerDieRoll(result: 'truth' | 'dare'): void {
    this.dieResult = result;
    this.spillSpinCard.visible = false;
    this.dieAnimTime = this.lowMotion ? -1 : 0;
    const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh');
    if (dieMesh && this.lowMotion) {
      dieMesh.position.set(0, 0.22, 0);
      dieMesh.rotation.set(result === 'truth' ? 0 : Math.PI, 0.22, 0);
    }
  }

  public triggerCardSpin(result: 'truth' | 'dare'): void {
    this.spillSpinCard.material =
      result === 'truth' ? this.mats.primaryAccent : this.mats.secondaryAccent;
    this.spillSpinCard.visible = true;
    this.spillSpinTime = this.lowMotion ? -1 : 0;
    if (this.lowMotion) {
      this.spillSpinCard.position.set(
        TABLE_SPILL_POS.x,
        TABLE_SPILL_POS.y + 0.36,
        TABLE_SPILL_POS.z,
      );
      this.spillSpinCard.rotation.set(0.15, 0, 0);
    }
  }

  public triggerDeckDeal(slot: 'A' | 'B' | 'reset'): void {
    if (slot === 'reset') {
      this.dealADealt = false;
      this.dealBDealt = false;
      this.dealATime = -1;
      this.dealBTime = -1;
      this.dealCardA.position.set(
        TABLE_GUN_DECK_POS.x,
        TABLE_GUN_DECK_POS.y + 0.17,
        TABLE_GUN_DECK_POS.z,
      );
      this.dealCardA.rotation.set(0, 0, 0);
      this.dealCardB.position.set(
        TABLE_GUN_DECK_POS.x,
        TABLE_GUN_DECK_POS.y + 0.16,
        TABLE_GUN_DECK_POS.z,
      );
      this.dealCardB.rotation.set(0, 0, 0);
      return;
    }

    if (slot === 'A') {
      this.dealADealt = true;
      if (this.lowMotion) {
        this.dealCardA.position.set(-0.62, TABLE_GUN_DECK_POS.y + 0.025, GUN_DEAL_LANDING_Z);
        this.dealCardA.rotation.set(0, 0.14, Math.PI);
      } else {
        this.dealATime = 0;
      }
    } else if (slot === 'B') {
      this.dealBDealt = true;
      if (this.lowMotion) {
        this.dealCardB.position.set(0.62, TABLE_GUN_DECK_POS.y + 0.025, GUN_DEAL_LANDING_Z);
        this.dealCardB.rotation.set(0, -0.14, -Math.PI);
      } else {
        this.dealBTime = 0;
      }
    }
  }

  public triggerTalkCardDraw(): void {
    if (this.lowMotion) {
      this.talkDrawCard.position.set(
        TABLE_TALK_DECK_POS.x + 0.45,
        TABLE_TALK_DECK_POS.y + 0.025,
        TABLE_TALK_DECK_POS.z + 0.08,
      );
      this.talkDrawCard.rotation.set(0, 0.18, Math.PI);
      return;
    }
    this.talkDrawTime = 0;
  }

  public setRevolverAimed(aimed: boolean): void {
    this.revolverAimed = aimed;
    if (this.lowMotion) {
      this.revolverAimBlend = aimed ? 1 : 0;
      this.applyRevolverPose(this.revolverAimBlend, 0, 0);
    }
  }

  public triggerRevolverShot(): void {
    this.revolverAimed = false;
    this.revolverShotTime = this.lowMotion ? -1 : 0;
    if (this.lowMotion) {
      this.revolverAimBlend = 0;
      this.applyRevolverPose(0, 0, 0);
    }
  }

  private applyRevolverPose(liftBlend: number, headAimBlend: number, recoil: number): void {
    const liftT = easeOutCubic(liftBlend);
    const headT = easeInOutCubic(headAimBlend);

    // Stage A: Rest on brass tray -> Tilted side showcase (to see cylinder spin!)
    const tiltedPos = new THREE.Vector3().lerpVectors(
      TABLE_GUN_REVOLVER_REST,
      TABLE_GUN_REVOLVER_TILT,
      liftT,
    );
    // Stage B: Tilted side showcase -> Aimed straight at the player's head
    this.revolverGroup.position.lerpVectors(tiltedPos, TABLE_GUN_REVOLVER_HEAD, headT);
    this.revolverGroup.position.z -= recoil * 0.14;
    this.revolverGroup.position.y += recoil * 0.11;

    const tiltRx = liftT * 0.22;
    const tiltRy = -0.22 + liftT * 0.85;
    const tiltRz = liftT * 0.16;

    // Local +X is barrel forward: Ry(-PI/2) + Rz(+0.44) points muzzle directly at the camera/head
    this.revolverGroup.rotation.x = THREE.MathUtils.lerp(tiltRx, 0, headT);
    this.revolverGroup.rotation.y = THREE.MathUtils.lerp(tiltRy, -Math.PI / 2, headT);
    this.revolverGroup.rotation.z = THREE.MathUtils.lerp(tiltRz, 0.44, headT) + recoil * 0.48;

    const hammer = this.revolverGroup.getObjectByName('Revolver_Hammer');
    if (hammer && this.revolverShotTime < 0) {
      hammer.rotation.z = -liftT * 0.32;
    }
  }

  private hitTestMenuTable(clientX: number, clientY: number): GameId | null {
    if (!this.renderer || this.currentPov !== 'menu') return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const targets = this.menuTableZones.map((z) => z.hitMesh);
    const hits = this.raycaster.intersectObjects(targets, false);
    if (hits.length > 0) {
      return (hits[0]!.object.userData.menuGameId as GameId | undefined) ?? null;
    }
    return null;
  }

  private hitTestProp(clientX: number, clientY: number): InteractivePropId | null {
    if (!this.renderer || this.interactiveProps.size === 0) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const targets: THREE.Object3D[] = [];
    if (this.interactiveProps.has('die')) targets.push(this.dieGroup);
    if (this.interactiveProps.has('gun_deck')) targets.push(this.gunDeckGroup);
    if (this.interactiveProps.has('revolver')) targets.push(this.revolverGroup);
    if (this.interactiveProps.has('talk_deck')) targets.push(this.talkDeckGroup);

    const hits = this.raycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        const pid = cur.userData.propId as InteractivePropId | undefined;
        if (pid && this.interactiveProps.has(pid)) return pid;
        cur = cur.parent;
      }
    }
    return null;
  }

  private isInteractiveUiTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;
    return (
      target.closest(
        'button, input, select, textarea, a, [role="dialog"], [role="button"], .tactile-card',
      ) !== null
    );
  }

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.graphicsTier === '2d') return;
    if (this.isInteractiveUiTarget(e.target)) {
      if (this.hoveredProp || this.hoveredMenuGame) {
        this.hoveredProp = null;
        this.hoveredMenuGame = null;
        document.body.style.cursor = '';
        this.refreshOutlineColors();
        this.refreshMenuHighlights();
      }
      return;
    }

    // Main Menu: hover soft white highlight over any of the 7 3D tables
    if (this.currentPov === 'menu' && this.onMenuTableClick) {
      const hitGame = this.hitTestMenuTable(e.clientX, e.clientY);
      if (hitGame !== this.hoveredMenuGame) {
        this.hoveredMenuGame = hitGame;
        document.body.style.cursor = hitGame ? 'pointer' : '';
        this.refreshMenuHighlights();
      }
      return;
    }

    if (this.interactiveProps.size === 0) return;
    const hit = this.hitTestProp(e.clientX, e.clientY);
    if (hit !== this.hoveredProp) {
      this.hoveredProp = hit;
      document.body.style.cursor = hit ? 'pointer' : '';
      this.refreshOutlineColors();
    }
  };

  private handleWindowClick = (e: MouseEvent): void => {
    if (this.graphicsTier === '2d' || this.isInteractiveUiTarget(e.target)) return;

    if (this.currentPov === 'menu' && this.onMenuTableClick) {
      const hitGame = this.hitTestMenuTable(e.clientX, e.clientY);
      if (hitGame) {
        this.onMenuTableClick(hitGame);
      }
      return;
    }

    if (!this.onPropClick || this.interactiveProps.size === 0) return;
    const hit = this.hitTestProp(e.clientX, e.clientY);
    if (hit) {
      this.onPropClick(hit);
    }
  };

  private refreshOutlineColors(): void {
    for (const [id, lines] of this.propOutlines.entries()) {
      const mat = this.hoveredProp === id ? this.outlineHoverMat : this.outlineMat;
      for (const line of lines) {
        line.material = mat;
      }
    }
  }

  private handleResize = (): void => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.camera.aspect = w / h;
    this.startCameraTransition(true);
    this.camera.updateProjectionMatrix();

    if (this.renderer) {
      // Lite 3D pixel ratio (1x) gives the sharpest uncropped POV & steady 60fps across devices
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(w, h, false);
    }
  };

  private handleVisibility = (): void => {
    this.isPaused = document.hidden;
    if (!this.isPaused) {
      this.clock.getDelta();
    }
  };

  private startLoop(): void {
    const tick = () => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);
      if (this.isPaused || !this.renderer || this.graphicsTier === '2d') return;

      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.updateAnimations(dt);
      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private updateAnimations(dt: number): void {
    // 1. Timed Quadratic Bezier Camera Walk across Lounge Room
    if (!this.lowMotion && this.camTweenElapsed < this.camTweenDuration) {
      this.camTweenElapsed = Math.min(this.camTweenElapsed + dt, this.camTweenDuration);
      const rawT = this.camTweenElapsed / this.camTweenDuration;
      const u = easeInOutCubic(rawT);
      const inv = 1 - u;

      // Quadratic Bezier: B(u) = (1-u)^2*P0 + 2(1-u)u*P1 + u^2*P2
      this.camPos.set(
        inv * inv * this.camFromPos.x + 2 * inv * u * this.camMidPos.x + u * u * this.camToPos.x,
        inv * inv * this.camFromPos.y + 2 * inv * u * this.camMidPos.y + u * u * this.camToPos.y,
        inv * inv * this.camFromPos.z + 2 * inv * u * this.camMidPos.z + u * u * this.camToPos.z,
      );
      this.camTarget.lerpVectors(this.camFromTarget, this.camToTarget, u);
      this.camera.fov = this.camFromFov + (this.camToFov - this.camFromFov) * u;
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camTarget);
      this.camera.updateProjectionMatrix();
    }

    // 2. Subtle outline pulse on clickable props & soft white pulse on menu tables
    if (this.interactiveProps.size > 0 && !this.lowMotion) {
      this.outlineMat.opacity = 0.55 + Math.sin(this.clock.elapsedTime * 3.4) * 0.25;
    }
    if (this.currentPov === 'menu' && !this.lowMotion) {
      const pulse = Math.sin(this.clock.elapsedTime * 2.4) * 0.08;
      for (const z of this.menuTableZones) {
        if (this.hoveredMenuGame === z.gameId) {
          z.ringMat.opacity = 0.94;
        } else if (this.glanceGameId === z.gameId) {
          z.ringMat.opacity = 0.72 + pulse;
        } else {
          z.ringMat.opacity = 0.28 + pulse * 0.5;
        }
      }
    }

    // 3. Spill or Thrill — Physical 3D 6-Sided S/T Die Toss, Multi-Bounce & Settle
    if (this.dieAnimTime >= 0) {
      this.dieAnimTime += dt;
      const dur = 1.15;
      const t = Math.min(this.dieAnimTime / dur, 1);
      const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh') ?? this.dieGroup.children[0];
      if (dieMesh) {
        // Lateral toss arc across felt mat, settling cleanly flat at y = 0.22
        const lateral = Math.sin(t * Math.PI) * 0.28 * (1 - t);
        const bounce = Math.abs(Math.sin(t * Math.PI * 3.5)) * Math.pow(1 - t, 1.35) * 0.68;
        dieMesh.position.set(lateral, 0.22 + bounce, -lateral * 0.6);

        if (t < 0.82) {
          const spinSpeed = (1 - t / 0.82) * 18 + 3;
          dieMesh.rotation.x += dt * spinSpeed;
          dieMesh.rotation.y += dt * (spinSpeed * 0.78);
          dieMesh.rotation.z += dt * (spinSpeed * 0.45);
        } else {
          // Smooth settle flat onto exact winning face (S up = 0, T up = PI)
          const settleT = easeOutCubic((t - 0.82) / 0.18);
          const targetX = this.dieResult === 'truth' ? 0 : Math.PI;
          const targetY = 0.22;
          dieMesh.rotation.x += (targetX - dieMesh.rotation.x) * settleT;
          dieMesh.rotation.y += (targetY - dieMesh.rotation.y) * settleT;
          dieMesh.rotation.z *= 1 - settleT;
        }
      }
      if (t >= 1) this.dieAnimTime = -1;
    }

    // 4. Spill or Thrill — Horizontal Spinning Card
    if (this.spillSpinTime >= 0) {
      this.spillSpinTime += dt;
      const t = Math.min(this.spillSpinTime / 0.88, 1);
      const u = easeOutCubic(t);
      this.spillSpinCard.position.set(
        TABLE_SPILL_POS.x,
        TABLE_SPILL_POS.y + 0.32 + Math.sin(t * Math.PI) * 0.28,
        TABLE_SPILL_POS.z,
      );
      this.spillSpinCard.rotation.set(0.18, u * Math.PI * 6, 0);
      if (t >= 1) this.spillSpinTime = -1;
    }

    // 5. Would You Rather — Parabolic 180-Flip Deal Card A & B
    if (this.dealATime >= 0 && this.dealADealt) {
      this.dealATime += dt;
      const t = Math.min(this.dealATime / 0.44, 1);
      const u = easeOutCubic(t);
      this.dealCardA.position.set(
        THREE.MathUtils.lerp(TABLE_GUN_DECK_POS.x, -0.62, u),
        TABLE_GUN_DECK_POS.y + 0.17 * (1 - u) + 0.025 * u + Math.sin(t * Math.PI) * 0.34,
        THREE.MathUtils.lerp(TABLE_GUN_DECK_POS.z, GUN_DEAL_LANDING_Z, u),
      );
      this.dealCardA.rotation.set(0, u * 0.14, u * Math.PI);
      if (t >= 1) this.dealATime = -1;
    }

    if (this.dealBTime >= 0 && this.dealBDealt) {
      this.dealBTime += dt;
      const t = Math.min(this.dealBTime / 0.44, 1);
      const u = easeOutCubic(t);
      this.dealCardB.position.set(
        THREE.MathUtils.lerp(TABLE_GUN_DECK_POS.x, 0.62, u),
        TABLE_GUN_DECK_POS.y + 0.16 * (1 - u) + 0.025 * u + Math.sin(t * Math.PI) * 0.34,
        THREE.MathUtils.lerp(TABLE_GUN_DECK_POS.z, GUN_DEAL_LANDING_Z, u),
      );
      this.dealCardB.rotation.set(0, -u * 0.14, -u * Math.PI);
      if (t >= 1) this.dealBTime = -1;
    }

    // 6. Talkative — Graceful Card Draw & Flip Arc
    if (this.talkDrawTime >= 0) {
      this.talkDrawTime += dt;
      const t = Math.min(this.talkDrawTime / 0.54, 1);
      const u = easeOutCubic(t);
      this.talkDrawCard.position.set(
        THREE.MathUtils.lerp(TABLE_TALK_DECK_POS.x, TABLE_TALK_DECK_POS.x + 0.45, u),
        TABLE_TALK_DECK_POS.y + 0.17 * (1 - u) + 0.025 * u + Math.sin(t * Math.PI) * 0.38,
        THREE.MathUtils.lerp(TABLE_TALK_DECK_POS.z, TABLE_TALK_DECK_POS.z + 0.08, u),
      );
      this.talkDrawCard.rotation.set(0, u * 0.18, u * Math.PI);
      if (t >= 1) this.talkDrawTime = -1;
    }

    // 7. Would You Rather — Revolver Pickup/Aim & Trigger Shot + Low-Poly Smoke Rings
    if (!this.lowMotion) {
      const targetBlend = this.revolverAimed || this.revolverShotTime >= 0 ? 1 : 0;
      if (Math.abs(this.revolverAimBlend - targetBlend) > 0.001) {
        const speed = targetBlend > this.revolverAimBlend ? 4.2 : 3.2;
        this.revolverAimBlend = THREE.MathUtils.clamp(
          this.revolverAimBlend + Math.sign(targetBlend - this.revolverAimBlend) * dt * speed,
          0,
          1,
        );
      }

      let headAimBlend = 0;
      let recoil = 0;
      if (this.revolverShotTime >= 0) {
        this.revolverShotTime += dt;
        const t = Math.min(this.revolverShotTime / 1.65, 1);
        const cyl = this.revolverGroup.getObjectByName('Revolver_Cylinder');
        const hammer = this.revolverGroup.getObjectByName('Revolver_Hammer');
        const trigger = this.revolverGroup.getObjectByName('Revolver_Trigger');

        // Stage 1 (0.00 -> 0.42): Side-tilted showcase + rapid cylinder spin
        if (cyl) cyl.rotation.x = easeOutCubic(Math.min(t / 0.42, 1)) * Math.PI * 6;

        // Stage 2 (0.42 -> 0.68): Swing barrel straight toward player's head + cock hammer
        if (t >= 0.42) {
          headAimBlend = Math.min((t - 0.42) / 0.26, 1);
        }
        if (hammer) {
          hammer.rotation.z = t < 0.42 ? -0.25 : t < 0.68 ? -0.58 : 0.18;
        }
        if (trigger) {
          trigger.rotation.z = t > 0.62 && t < 0.82 ? -0.38 : 0;
        }

        // Stage 3 (0.68 -> 1.00): Hammer snaps, upward recoil kick, soft smoke rings toward player
        if (t >= 0.68) {
          const rt = (t - 0.68) / 0.32;
          recoil = Math.sin(Math.min(rt * 3.6, Math.PI)) * (1 - rt);

          this.smokeMat.opacity = Math.max(0, (1 - rt) * 0.72);
          this.smokeRings.forEach((ring, i) => {
            ring.visible = rt < 0.96;
            const ringScale = 1 + rt * (4.6 + i * 2.0);
            ring.scale.setScalar(ringScale);
            ring.position.set(
              this.revolverGroup.position.x,
              this.revolverGroup.position.y + 0.24 + rt * (0.28 + i * 0.12),
              this.revolverGroup.position.z + 0.36 + rt * (0.42 + i * 0.18),
            );
            ring.rotation.set(-0.35, 0, 0);
          });
        }

        if (t >= 1) {
          this.revolverShotTime = -1;
          this.smokeRings.forEach((r) => {
            r.visible = false;
          });
        }
      }

      this.applyRevolverPose(this.revolverAimBlend, headAimBlend, recoil);
      // Gentle alive hover sway while aimed
      if (this.revolverAimed && this.revolverShotTime < 0 && this.revolverAimBlend > 0.8) {
        this.revolverGroup.position.y += Math.sin(this.clock.elapsedTime * 2.6) * 0.012;
      }
    }
  }

  private destroyRenderer(): void {
    if (this.renderer) {
      this.renderer.domElement.remove();
      this.renderer.dispose();
      this.renderer = null;
    }
  }

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('click', this.handleWindowClick);
    document.removeEventListener('visibilitychange', this.handleVisibility);
    document.body.style.cursor = '';
    this.destroyRenderer();
  }
}
