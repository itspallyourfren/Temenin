import * as THREE from 'three';

export interface SceneMaterialBank {
  woodDark: THREE.MeshStandardMaterial;
  woodWarm: THREE.MeshStandardMaterial;
  felt: THREE.MeshStandardMaterial;
  cardIvory: THREE.MeshStandardMaterial;
  primaryAccent: THREE.MeshStandardMaterial;
  secondaryAccent: THREE.MeshStandardMaterial;
  metalSlate: THREE.MeshStandardMaterial;
  brassMatte: THREE.MeshStandardMaterial;
  ceramic: THREE.MeshStandardMaterial;
  lampGlow: THREE.MeshStandardMaterial;
}

export function createMaterialBank(): SceneMaterialBank {
  return {
    woodDark: new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.78, metalness: 0.05, flatShading: true }),
    woodWarm: new THREE.MeshStandardMaterial({ color: 0x8b5e3c, roughness: 0.72, metalness: 0.04, flatShading: true }),
    felt: new THREE.MeshStandardMaterial({ color: 0x35635a, roughness: 0.94, metalness: 0.0, flatShading: true }),
    cardIvory: new THREE.MeshStandardMaterial({ color: 0xfcf8f2, roughness: 0.65, metalness: 0.02, flatShading: true }),
    primaryAccent: new THREE.MeshStandardMaterial({ color: 0xa84a35, roughness: 0.58, metalness: 0.05, flatShading: true }),
    secondaryAccent: new THREE.MeshStandardMaterial({ color: 0x35635a, roughness: 0.58, metalness: 0.05, flatShading: true }),
    metalSlate: new THREE.MeshStandardMaterial({ color: 0x464b52, roughness: 0.42, metalness: 0.68, flatShading: true }),
    brassMatte: new THREE.MeshStandardMaterial({ color: 0xb68d4c, roughness: 0.38, metalness: 0.62, flatShading: true }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0xe6d6c3, roughness: 0.55, metalness: 0.05, flatShading: true }),
    lampGlow: new THREE.MeshStandardMaterial({
      color: 0xf2cfa0,
      emissive: 0xd99b52,
      emissiveIntensity: 0.35,
      roughness: 0.6,
      flatShading: true,
    }),
  };
}

export function updateMaterialBankTheme(
  bank: SceneMaterialBank,
  theme: 'light' | 'dark',
  colorBlind: boolean,
): void {
  if (colorBlind) {
    bank.primaryAccent.color.setHex(theme === 'light' ? 0x2b5c87 : 0x5d8eb8);
    bank.secondaryAccent.color.setHex(theme === 'light' ? 0x9e5322 : 0xc48854);
    bank.felt.color.setHex(theme === 'light' ? 0x2b6959 : 0x24473e);
  } else {
    bank.primaryAccent.color.setHex(theme === 'light' ? 0xa84a35 : 0xc97b63);
    bank.secondaryAccent.color.setHex(theme === 'light' ? 0x35635a : 0x5a8c82);
    bank.felt.color.setHex(theme === 'light' ? 0x35635a : 0x273f3a);
  }

  bank.cardIvory.color.setHex(theme === 'light' ? 0xfcf8f2 : 0xe9dfd3);
  bank.lampGlow.emissiveIntensity = theme === 'light' ? 0.25 : 0.48;
}

export function buildProceduralLoungeTable(mats: SceneMaterialBank): THREE.Group {
  const group = new THREE.Group();
  group.name = 'LoungeTable_Fallback';

  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.24, 4.2), mats.woodDark);
  tableTop.position.set(0, -0.12, 0);
  group.add(tableTop);

  const feltMat = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 3.2), mats.felt);
  feltMat.position.set(0, 0.015, 0);
  group.add(feltMat);

  // Subtle sunset louver slats in the background
  const louverGroup = new THREE.Group();
  louverGroup.position.set(0, 1.35, -2.5);
  for (let i = 0; i < 5; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.09, 0.08), mats.woodWarm);
    slat.position.y = (i - 2) * 0.28;
    slat.rotation.x = 0.22;
    louverGroup.add(slat);
  }
  group.add(louverGroup);

  // Cozy ceramic desk lamp on right side
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 16), mats.ceramic);
  lampBase.position.set(1.95, 0.14, -0.85);
  group.add(lampBase);

  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.55, 12), mats.brassMatte);
  lampStem.position.set(1.95, 0.5, -0.85);
  group.add(lampStem);

  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.34, 18, 1, true), mats.lampGlow);
  lampShade.position.set(1.95, 0.78, -0.85);
  group.add(lampShade);

  return group;
}

export function buildProceduralFateDie(mats: SceneMaterialBank): THREE.Group {
  const group = new THREE.Group();
  group.name = 'FateDie_Fallback';

  const die = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), mats.primaryAccent);
  die.name = 'FateDie_Mesh';
  die.position.set(0, 0.22, 0);
  group.add(die);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.016, 8, 24), mats.brassMatte);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, 0.02, 0);
  group.add(ring);

  return group;
}

export function buildProceduralCardDeck(mats: SceneMaterialBank): THREE.Group {
  const group = new THREE.Group();
  group.name = 'CardDeck_Fallback';

  const stack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.8), mats.cardIvory);
  stack.position.set(0, 0.08, 0);
  group.add(stack);

  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.012, 0.72), mats.primaryAccent);
  topTrim.position.set(0, 0.155, 0);
  group.add(topTrim);

  const singleCard = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.018, 0.78), mats.cardIvory);
  singleCard.name = 'Single_Card';
  singleCard.position.set(0, 0.17, 0);
  group.add(singleCard);

  return group;
}

export function buildProceduralRevolver(mats: SceneMaterialBank): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Revolver_Fallback';

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 0.08), mats.metalSlate);
  body.name = 'Revolver_Body';
  body.position.set(0.12, 0.14, 0);
  group.add(body);

  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.075), mats.woodWarm);
  grip.position.set(-0.22, 0.04, 0);
  grip.rotation.z = 0.28;
  group.add(grip);

  const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 12), mats.brassMatte);
  cylinder.name = 'Revolver_Cylinder';
  cylinder.rotation.z = Math.PI / 2;
  cylinder.position.set(-0.02, 0.14, 0);
  group.add(cylinder);

  const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.03), mats.metalSlate);
  hammer.name = 'Revolver_Hammer';
  hammer.position.set(-0.15, 0.2, 0);
  group.add(hammer);

  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.02), mats.brassMatte);
  trigger.name = 'Revolver_Trigger';
  trigger.position.set(-0.08, 0.05, 0);
  group.add(trigger);

  return group;
}

export function buildProceduralAccents(mats: SceneMaterialBank): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Accents_Fallback';

  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 16), mats.woodWarm);
  coaster.position.set(1.2, 0.02, 0.55);
  group.add(coaster);

  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.24, 16), mats.ceramic);
  mug.position.set(1.2, 0.15, 0.55);
  group.add(mug);

  return group;
}
