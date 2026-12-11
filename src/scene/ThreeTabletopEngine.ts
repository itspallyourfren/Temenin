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

const TABLE_SPILL_POS = new THREE.Vector3(-2.6, 0.795, -0.6);
const TABLE_GUN_DECK_POS = new THREE.Vector3(0.0, 0.795, -1.96);
const TABLE_GUN_REVOLVER_POS = new THREE.Vector3(0.0, 0.795, -1.5);
const TABLE_TALK_DECK_POS = new THREE.Vector3(2.6, 0.795, -0.6);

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
  private dieGroup = new THREE.Group();
  private gunDeckGroup = new THREE.Group();
  private revolverGroup = new THREE.Group();
  private talkDeckGroup = new THREE.Group();

  private outlineMat: THREE.LineBasicMaterial;
  private outlineHoverMat: THREE.LineBasicMaterial;
  private propOutlines = new Map<InteractivePropId, THREE.LineSegments[]>();
  private interactiveProps = new Set<InteractivePropId>();
  private hoveredProp: InteractivePropId | null = null;
  private onPropClick: ((prop: InteractivePropId) => void) | null = null;

  private currentPov: CameraPovId = 'menu';
  private glanceGameId: GameId = 'spill_or_thrill';
  private graphicsTier: GraphicsTier = 'full';
  private lowMotion = false;
  private theme: ThemeMode = 'light';

  private camPos = new THREE.Vector3(0, 1.85, 3.85);
  private camTarget = new THREE.Vector3(0, 0.95, -0.8);
  private targetPos = new THREE.Vector3(0, 1.85, 3.85);
  private targetLook = new THREE.Vector3(0, 0.95, -0.8);
  private targetFov = 46;

  private rafId: number | null = null;
  private isPaused = false;
  private disposed = false;
  private clock = new THREE.Clock();

  // Prop animation timers
  private dieAnimTime = -1;
  private dieResult: 'truth' | 'dare' = 'truth';
  private cardSpinTime = -1;
  private talkDrawTime = -1;
  private revolverAnimTime = -1;

  constructor(container: HTMLElement) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 45);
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

    this.setupLights();
    this.setupPropMounts();
    this.initRenderer();
    this.applyCameraTarget(true);
    this.loadGlbAssets();

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('click', this.handleWindowClick);
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.startLoop();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xfff1dc, 0x4b3b32, 1.2);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffcf99, 1.5);
    sun.position.set(4.5, 5.2, 3.0);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(0xa3bac7, 0.48);
    fill.position.set(-4.2, 2.8, 3.5);
    this.scene.add(fill);
  }

  private setupPropMounts(): void {
    // Fallback room geometry while lounge_room.glb loads
    const fallbackRoom = buildProceduralLoungeTable(this.mats);
    fallbackRoom.position.set(0, 0.78, -1.9);
    this.roomGroup.add(fallbackRoom);
    this.scene.add(this.roomGroup);

    // Table 1 (West): Spill or Thrill Fate Die
    this.dieGroup.position.copy(TABLE_SPILL_POS);
    this.dieGroup.userData.propId = 'die';
    this.dieGroup.add(buildProceduralFateDie(this.mats));
    this.scene.add(this.dieGroup);

    // Table 2 (North): Gun to Your Head Deck + Revolver
    this.gunDeckGroup.position.copy(TABLE_GUN_DECK_POS);
    this.gunDeckGroup.userData.propId = 'gun_deck';
    this.gunDeckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.gunDeckGroup);

    this.revolverGroup.position.copy(TABLE_GUN_REVOLVER_POS);
    this.revolverGroup.rotation.y = -0.25;
    this.revolverGroup.userData.propId = 'revolver';
    this.revolverGroup.add(buildProceduralRevolver(this.mats));
    this.scene.add(this.revolverGroup);

    // Table 3 (East): Talkative Deck
    this.talkDeckGroup.position.copy(TABLE_TALK_DECK_POS);
    this.talkDeckGroup.userData.propId = 'talk_deck';
    this.talkDeckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.talkDeckGroup);

    this.rebuildOutlines('die', this.dieGroup);
    this.rebuildOutlines('gun_deck', this.gunDeckGroup);
    this.rebuildOutlines('revolver', this.revolverGroup);
    this.rebuildOutlines('talk_deck', this.talkDeckGroup);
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
      line.scale.setScalar(1.015);
      line.visible = this.interactiveProps.has(propId);
      line.raycast = () => {}; // Never block mesh raycast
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
    const loadMount = (
      file: string,
      mount: THREE.Group,
      propId?: InteractivePropId,
    ) => {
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
        () => {
          // Keep procedural fallback seamlessly if .glb is absent
        },
      );
    };

    loadMount('lounge_room.glb', this.roomGroup);
    loadMount('fate_die.glb', this.dieGroup, 'die');
    loadMount('card_deck.glb', this.gunDeckGroup, 'gun_deck');
    loadMount('revolver_prop.glb', this.revolverGroup, 'revolver');
    loadMount('card_deck.glb', this.talkDeckGroup, 'talk_deck');
  }

  private rebindThemeMaterials(root: THREE.Object3D): void {
    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const applyMat = (mat: THREE.Material): THREE.Material => {
        const name = (mat.name || child.name || '').toLowerCase();
        if (name.includes('primary') || name.includes('accent_a')) return this.mats.primaryAccent;
        if (name.includes('secondary') || name.includes('accent_b')) return this.mats.secondaryAccent;
        if (name.includes('felt')) return this.mats.felt;
        if (name.includes('ivory') || name.includes('card')) return this.mats.cardIvory;
        if (name.includes('brass')) return this.mats.brassMatte;
        if (name.includes('slate') || name.includes('metal')) return this.mats.metalSlate;
        if (name.includes('lamp')) return this.mats.lampGlow;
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
    this.scene.fog = new THREE.Fog(bgHex, 8.5, 19);
    this.outlineMat.color.setHex(this.theme === 'light' ? 0x2b221d : 0xf2e9df);
    this.outlineHoverMat.color.setHex(this.theme === 'light' ? 0xa84a35 : 0xdc937b);
  }

  public syncTheme(theme: ThemeMode, colorBlind: boolean): void {
    this.theme = theme;
    updateMaterialBankTheme(this.mats, theme, colorBlind);
    this.syncSceneBackground();
  }

  public setLowMotion(lowMotion: boolean): void {
    this.lowMotion = lowMotion;
    if (lowMotion) {
      this.applyCameraTarget(true);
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
    this.currentPov = pov;
    this.applyCameraTarget(this.lowMotion);
  }

  public setCarouselGlance(gameId: GameId): void {
    this.glanceGameId = gameId;
    if (this.currentPov === 'menu') {
      this.applyCameraTarget(this.lowMotion);
    }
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

  private applyCameraTarget(snap: boolean): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const isPortrait = h > w;
    const pose = isPortrait
      ? POV_STATIONS[this.currentPov].portrait
      : POV_STATIONS[this.currentPov].landscape;
    this.targetPos.set(...pose.position);

    if (this.currentPov === 'menu') {
      const glance = CAROUSEL_GLANCE_TARGETS[this.glanceGameId] ?? pose.target;
      this.targetLook.set(...glance);
    } else {
      this.targetLook.set(...pose.target);
    }

    this.targetFov = pose.fov;

    if (snap) {
      this.camPos.copy(this.targetPos);
      this.camTarget.copy(this.targetLook);
      this.camera.fov = this.targetFov;
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camTarget);
      this.camera.updateProjectionMatrix();
    }
  }

  public triggerDieRoll(result: 'truth' | 'dare'): void {
    this.dieResult = result;
    this.dieAnimTime = this.lowMotion ? -1 : 0;
    const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh');
    if (dieMesh && this.lowMotion) {
      // Snap S (+Y up) for truth/spill or T (-Y up) for dare/thrill
      dieMesh.rotation.set(result === 'truth' ? 0 : Math.PI, 0, 0);
    }
  }

  public triggerCardSpin(_result: 'truth' | 'dare'): void {
    this.cardSpinTime = this.lowMotion ? -1 : 0;
  }

  public triggerTalkCardDraw(): void {
    this.talkDrawTime = this.lowMotion ? -1 : 0;
  }

  public triggerDeckDeal(slot: 'A' | 'B' | 'reset'): void {
    const card = this.gunDeckGroup.getObjectByName('Single_Card');
    if (!card) return;
    if (slot === 'reset') {
      card.position.set(0, 0.175, 0);
      card.rotation.set(0, 0, 0);
    } else if (slot === 'A') {
      card.position.set(-0.52, 0.19, 0.06);
      card.rotation.set(0, 0.12, 0);
    } else {
      card.position.set(0.52, 0.19, 0.06);
      card.rotation.set(0, -0.12, 0);
    }
  }

  public triggerRevolverShot(): void {
    this.revolverAnimTime = this.lowMotion ? -1 : 0;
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
    return target.closest('button, input, select, textarea, a, [role="dialog"]') !== null;
  }

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.graphicsTier === '2d' || this.interactiveProps.size === 0) return;
    if (this.isInteractiveUiTarget(e.target)) {
      if (this.hoveredProp) {
        this.hoveredProp = null;
        document.body.style.cursor = '';
        this.refreshOutlineColors();
      }
      return;
    }

    const hit = this.hitTestProp(e.clientX, e.clientY);
    if (hit !== this.hoveredProp) {
      this.hoveredProp = hit;
      document.body.style.cursor = hit ? 'pointer' : '';
      this.refreshOutlineColors();
    }
  };

  private handleWindowClick = (e: MouseEvent): void => {
    if (this.graphicsTier === '2d' || !this.onPropClick || this.interactiveProps.size === 0) {
      return;
    }
    if (this.isInteractiveUiTarget(e.target)) return;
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
    this.applyCameraTarget(this.lowMotion);
    this.camera.updateProjectionMatrix();

    if (this.renderer) {
      const isMobile = w < 768;
      const maxDpr = this.graphicsTier === 'lite' ? 1 : isMobile ? 1.5 : 2;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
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
    if (!this.lowMotion) {
      const lerpAlpha = 1 - Math.exp(-4.8 * dt);
      this.camPos.lerp(this.targetPos, lerpAlpha);
      this.camTarget.lerp(this.targetLook, lerpAlpha);
      this.camera.fov += (this.targetFov - this.camera.fov) * lerpAlpha;
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camTarget);
      this.camera.updateProjectionMatrix();
    }

    // Subtle pulse opacity on active interactive outlines
    if (this.interactiveProps.size > 0 && !this.lowMotion) {
      this.outlineMat.opacity = 0.55 + Math.sin(this.clock.elapsedTime * 3.4) * 0.25;
    }

    // Fate Die S/T bounce & settle
    if (this.dieAnimTime >= 0) {
      this.dieAnimTime += dt;
      const t = Math.min(this.dieAnimTime / 0.9, 1);
      const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh') ?? this.dieGroup.children[0];
      if (dieMesh) {
        dieMesh.position.y = 0.26 + Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t) * 0.52;
        if (t < 0.92) {
          dieMesh.rotation.x += dt * 15 * (1 - t);
          dieMesh.rotation.y += dt * 11 * (1 - t);
        } else {
          dieMesh.rotation.set(this.dieResult === 'truth' ? 0 : Math.PI, 0, 0);
        }
      }
      if (t >= 1) this.dieAnimTime = -1;
    }

    // Horizontal Card Spin (Spill or Thrill)
    if (this.cardSpinTime >= 0) {
      this.cardSpinTime += dt;
      const t = Math.min(this.cardSpinTime / 0.8, 1);
      const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh') ?? this.dieGroup.children[0];
      if (dieMesh) {
        dieMesh.position.y = 0.26 + Math.sin(t * Math.PI) * 0.32;
        dieMesh.rotation.y = t * Math.PI * 4;
      }
      if (t >= 1) this.cardSpinTime = -1;
    }

    // Talkative Deck draw lift
    if (this.talkDrawTime >= 0) {
      this.talkDrawTime += dt;
      const t = Math.min(this.talkDrawTime / 0.45, 1);
      const card = this.talkDeckGroup.getObjectByName('Single_Card');
      if (card) {
        card.position.y = 0.175 + Math.sin(t * Math.PI) * 0.24;
        card.rotation.y = Math.sin(t * Math.PI) * 0.45;
      }
      if (t >= 1) this.talkDrawTime = -1;
    }

    // Revolver cylinder spin + hammer drop
    if (this.revolverAnimTime >= 0) {
      this.revolverAnimTime += dt;
      const t = Math.min(this.revolverAnimTime / 0.75, 1);
      const cyl = this.revolverGroup.getObjectByName('Revolver_Cylinder');
      const hammer = this.revolverGroup.getObjectByName('Revolver_Hammer');
      if (cyl) cyl.rotation.x = t * Math.PI * 3;
      if (hammer) hammer.rotation.z = t < 0.7 ? -0.45 * (t / 0.7) : 0.15;
      if (t >= 1) this.revolverAnimTime = -1;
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
