import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { GraphicsTier, ThemeMode } from '../store/useAppStore';
import { POV_STATIONS, type CameraPovId } from './povConfig';
import {
  buildProceduralAccents,
  buildProceduralCardDeck,
  buildProceduralFateDie,
  buildProceduralLoungeTable,
  buildProceduralRevolver,
  createMaterialBank,
  updateMaterialBankTheme,
  type SceneMaterialBank,
} from './proceduralProps';

export class ThreeTabletopEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private mats: SceneMaterialBank;
  private loader = new GLTFLoader();

  private tableGroup = new THREE.Group();
  private dieGroup = new THREE.Group();
  private deckGroup = new THREE.Group();
  private revolverGroup = new THREE.Group();
  private accentsGroup = new THREE.Group();

  private currentPov: CameraPovId = 'menu';
  private graphicsTier: GraphicsTier = 'full';
  private lowMotion = false;
  private theme: ThemeMode = 'light';

  private camPos = new THREE.Vector3(0, 3.1, 4.6);
  private camTarget = new THREE.Vector3(0, 0.25, 0);
  private targetPos = new THREE.Vector3(0, 3.1, 4.6);
  private targetLook = new THREE.Vector3(0, 0.25, 0);
  private targetFov = 42;

  private rafId: number | null = null;
  private isPaused = false;
  private disposed = false;
  private clock = new THREE.Clock();

  // Prop animation states
  private dieAnimTime = -1;
  private cardSpinTime = -1;
  private revolverAnimTime = -1;
  private deckSlotState: 'reset' | 'A' | 'B' = 'reset';

  constructor(container: HTMLElement) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 40);
    this.mats = createMaterialBank();

    this.setupLights();
    this.setupPropMounts();
    this.initRenderer();
    this.applyCameraTarget(true);
    this.loadGlbAssets();

    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.startLoop();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xfff1dc, 0x4b3b32, 1.15);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffcf99, 1.45);
    sun.position.set(3.5, 4.2, 2.2);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(0x9fb8c7, 0.45);
    fill.position.set(-3.2, 2.4, 3.5);
    this.scene.add(fill);
  }

  private setupPropMounts(): void {
    this.tableGroup.add(buildProceduralLoungeTable(this.mats));
    this.scene.add(this.tableGroup);

    this.dieGroup.position.set(-1.05, 0.03, 0.18);
    this.dieGroup.add(buildProceduralFateDie(this.mats));
    this.scene.add(this.dieGroup);

    this.deckGroup.position.set(0.0, 0.03, 0.05);
    this.deckGroup.add(buildProceduralCardDeck(this.mats));
    this.scene.add(this.deckGroup);

    this.revolverGroup.position.set(0.05, 0.03, 0.72);
    this.revolverGroup.rotation.y = -0.35;
    this.revolverGroup.add(buildProceduralRevolver(this.mats));
    this.scene.add(this.revolverGroup);

    this.accentsGroup.add(buildProceduralAccents(this.mats));
    this.scene.add(this.accentsGroup);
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
    const loadMount = (file: string, mount: THREE.Group, onLoaded?: (obj: THREE.Object3D) => void) => {
      this.loader.load(
        `${base}models/${file}`,
        (gltf) => {
          if (this.disposed) return;
          mount.clear();
          this.rebindThemeMaterials(gltf.scene);
          mount.add(gltf.scene);
          onLoaded?.(gltf.scene);
        },
        undefined,
        () => {
          // Keep procedural fallback seamlessly if .glb is absent
        },
      );
    };

    loadMount('lounge_table.glb', this.tableGroup);
    loadMount('fate_die.glb', this.dieGroup);
    loadMount('card_deck.glb', this.deckGroup);
    loadMount('revolver_prop.glb', this.revolverGroup);
    loadMount('lounge_accents.glb', this.accentsGroup);
  }

  private rebindThemeMaterials(root: THREE.Object3D): void {
    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const mat = child.material as THREE.Material | undefined;
      const name = (mat?.name || child.name || '').toLowerCase();
      if (name.includes('primary') || name.includes('accent_a')) {
        child.material = this.mats.primaryAccent;
      } else if (name.includes('secondary') || name.includes('accent_b')) {
        child.material = this.mats.secondaryAccent;
      } else if (name.includes('felt')) {
        child.material = this.mats.felt;
      } else if (name.includes('ivory') || name.includes('card')) {
        child.material = this.mats.cardIvory;
      } else if (name.includes('brass')) {
        child.material = this.mats.brassMatte;
      } else if (name.includes('slate') || name.includes('metal')) {
        child.material = this.mats.metalSlate;
      } else if (name.includes('lamp')) {
        child.material = this.mats.lampGlow;
      }
    });
  }

  private syncSceneBackground(): void {
    const bgHex = this.theme === 'light' ? 0xf5ece2 : 0x1e1917;
    this.scene.background = new THREE.Color(bgHex);
    this.scene.fog = new THREE.Fog(bgHex, 7.5, 16);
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

  private applyCameraTarget(snap: boolean): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const isPortrait = h > w;
    const pose = isPortrait ? POV_STATIONS[this.currentPov].portrait : POV_STATIONS[this.currentPov].landscape;
    this.targetPos.set(...pose.position);
    this.targetLook.set(...pose.target);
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
    const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh') ?? this.dieGroup.children[0];
    if (dieMesh instanceof THREE.Mesh) {
      dieMesh.material = result === 'truth' ? this.mats.primaryAccent : this.mats.secondaryAccent;
    }
    this.dieAnimTime = this.lowMotion ? -1 : 0;
  }

  public triggerCardSpin(result: 'truth' | 'dare'): void {
    const card = this.deckGroup.getObjectByName('Single_Card');
    if (card instanceof THREE.Mesh) {
      card.material = result === 'truth' ? this.mats.primaryAccent : this.mats.secondaryAccent;
    }
    this.cardSpinTime = this.lowMotion ? -1 : 0;
  }

  public triggerDeckDeal(slot: 'A' | 'B' | 'reset'): void {
    this.deckSlotState = slot;
    const card = this.deckGroup.getObjectByName('Single_Card');
    if (!card) return;
    if (slot === 'reset') {
      card.position.set(0, 0.17, 0);
      card.rotation.set(0, 0, 0);
    } else if (slot === 'A') {
      card.position.set(-0.52, 0.18, 0.08);
      card.rotation.set(0, 0.12, 0);
    } else {
      card.position.set(0.52, 0.18, 0.08);
      card.rotation.set(0, -0.12, 0);
    }
  }

  public triggerRevolverShot(): void {
    this.revolverAnimTime = this.lowMotion ? -1 : 0;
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
    // Camera smooth glide
    if (!this.lowMotion) {
      const lerpAlpha = 1 - Math.exp(-5.5 * dt);
      this.camPos.lerp(this.targetPos, lerpAlpha);
      this.camTarget.lerp(this.targetLook, lerpAlpha);
      this.camera.fov += (this.targetFov - this.camera.fov) * lerpAlpha;
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camTarget);
      this.camera.updateProjectionMatrix();
    }

    // Fate Die roll
    if (this.dieAnimTime >= 0) {
      this.dieAnimTime += dt;
      const t = Math.min(this.dieAnimTime / 0.95, 1);
      const dieMesh = this.dieGroup.getObjectByName('FateDie_Mesh') ?? this.dieGroup.children[0];
      if (dieMesh) {
        dieMesh.position.y = 0.26 + Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t) * 0.55;
        dieMesh.rotation.x += dt * 14 * (1 - t);
        dieMesh.rotation.y += dt * 11 * (1 - t);
      }
      if (t >= 1) this.dieAnimTime = -1;
    }

    // Horizontal Card Spin
    if (this.cardSpinTime >= 0) {
      this.cardSpinTime += dt;
      const t = Math.min(this.cardSpinTime / 0.85, 1);
      const card = this.deckGroup.getObjectByName('Single_Card');
      if (card) {
        card.position.y = 0.17 + Math.sin(t * Math.PI) * 0.35;
        card.rotation.y = t * Math.PI * 4;
      }
      if (t >= 1) {
        this.cardSpinTime = -1;
        this.triggerDeckDeal(this.deckSlotState);
      }
    }

    // Revolver cylinder spin + hammer drop
    if (this.revolverAnimTime >= 0) {
      this.revolverAnimTime += dt;
      const t = Math.min(this.revolverAnimTime / 0.75, 1);
      const cyl = this.revolverGroup.getObjectByName('Revolver_Cylinder');
      const hammer = this.revolverGroup.getObjectByName('Revolver_Hammer');
      if (cyl) {
        cyl.rotation.x = t * Math.PI * 3;
      }
      if (hammer) {
        hammer.rotation.z = t < 0.7 ? -0.45 * (t / 0.7) : 0.15;
      }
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
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibility);
    this.destroyRenderer();
  }
}
