import * as THREE from 'three';
import { TROPHIES_DATA } from '../data.js';

function createTrophyMesh(shape, color) {
  const trophy = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.35,
    metalness: 0.85,
    roughness: 0.18
  });

  if (shape === 'cup') {
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.44, 16), mat);
    bowl.position.y = 0.28;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.26, 12), mat);
    stem.position.y = -0.02;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.1, 16), mat);
    base.position.y = -0.18;
    const handleL = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.028, 8, 20, Math.PI), mat);
    handleL.rotation.z = Math.PI / 2;
    handleL.position.set(-0.28, 0.32, 0);
    const handleR = handleL.clone();
    handleR.rotation.z = -Math.PI / 2;
    handleR.position.set(0.28, 0.32, 0);
    trophy.add(bowl, stem, base, handleL, handleR);
  } else if (shape === 'star') {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), mat);
    core.position.y = 0.16;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.035, 10, 32),
      new THREE.MeshBasicMaterial({ color })
    );
    ring.position.y = 0.16;
    ring.rotation.x = Math.PI / 3;
    trophy.add(core, ring);
  } else if (shape === 'prism') {
    const prism = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.72, 6),
      new THREE.MeshPhysicalMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.3,
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.88
      })
    );
    prism.position.y = 0.18;
    trophy.add(prism);
  } else {
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 14, 36), mat);
    ring1.position.y = 0.18;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 12, 32), mat);
    ring2.position.y = 0.18;
    ring2.rotation.y = Math.PI / 2;
    const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    gem.position.y = 0.18;
    trophy.add(ring1, ring2, gem);
  }

  return trophy;
}

export function createTrophiesZone(scene, interactives) {
  const zoneX = -5;
  const group = new THREE.Group();
  group.position.set(zoneX, 0, 0);
  scene.add(group);

  // Zone ambient light
  const spot = new THREE.PointLight(0xfbbf24, 2.8, 10);
  spot.position.set(0, 3.8, 1.5);
  group.add(spot);

  // Curved gallery floor arc
  const arcPad = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 4.2, 48, 1, Math.PI * 0.12, Math.PI * 0.76),
    new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide
    })
  );
  arcPad.rotation.x = -Math.PI / 2;
  arcPad.position.set(0, 0.02, 1.4);
  group.add(arcPad);

  const trophyObjects = [];
  const positions = [
    { x: -2.4, z: 0.35 },
    { x: -0.8, z: -0.45 },
    { x: 0.8, z: -0.45 },
    { x: 2.4, z: 0.35 }
  ];

  TROPHIES_DATA.forEach((item, idx) => {
    const pos = positions[idx];
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(pos.x, 0, pos.z);

    // Hexagonal Pedestal
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x111a33,
      metalness: 0.85,
      roughness: 0.25
    });
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 1.05, 6), pedMat);
    ped.position.y = 0.525;
    pedestalGroup.add(ped);

    // Pedestal glowing trim
    const trim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.05, 6),
      new THREE.MeshBasicMaterial({ color: item.color })
    );
    trim.position.y = 1.04;
    pedestalGroup.add(trim);

    // Floating 3D Trophy
    const trophy = createTrophyMesh(item.shape, item.color);
    trophy.position.y = 1.55;
    pedestalGroup.add(trophy);

    // Energy Halo Ring around trophy
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.46, 0.5, 32),
      new THREE.MeshBasicMaterial({
        color: item.color,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 1.18;
    pedestalGroup.add(halo);

    // Invisible hit collider for easy clicking
    const hitbox = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 1.4, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 1.55;
    hitbox.userData = {
      interactive: true,
      tag: 'ZONA 02 // TROFEO',
      hoverTitle: item.title,
      data: item,
      focusPos: { x: zoneX + pos.x, y: 2.05, z: pos.z + 3.1 },
      focusLookAt: { x: zoneX + pos.x, y: 1.55, z: pos.z }
    };
    pedestalGroup.add(hitbox);
    interactives.push(hitbox);

    trophyObjects.push({
      trophy,
      halo,
      phase: idx * 1.3
    });

    group.add(pedestalGroup);
  });

  return {
    update(time) {
      trophyObjects.forEach((obj) => {
        obj.trophy.rotation.y = time * 0.75 + obj.phase;
        obj.trophy.position.y = 1.55 + Math.sin(time * 2 + obj.phase) * 0.08;
        obj.halo.scale.setScalar(1 + Math.sin(time * 2.5 + obj.phase) * 0.06);
      });
    }
  };
}
