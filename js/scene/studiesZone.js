import * as THREE from 'three';
import { COMMUNITY_GLOBE_DATA, STUDIES_DATA } from '../data.js';
import { createStudyPlaqueTexture } from '../textures.js';

export function createStudiesZone(scene, interactives) {
  const zoneX = 15;
  const group = new THREE.Group();
  group.position.set(zoneX, 0, 0);
  scene.add(group);

  const spot = new THREE.PointLight(0xec4899, 2.8, 11);
  spot.position.set(0, 4.0, 1.8);
  group.add(spot);

  // Central Community Learning Holo-Table & Globe
  const tableGroup = new THREE.Group();
  tableGroup.position.set(0, 0, 0.8);

  const tableBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.15, 0.85, 24),
    new THREE.MeshStandardMaterial({
      color: 0x111a33,
      metalness: 0.85,
      roughness: 0.25
    })
  );
  tableBase.position.y = 0.425;
  tableGroup.add(tableBase);

  const tableRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.98, 0.025, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  tableRing.rotation.x = Math.PI / 2;
  tableRing.position.y = 0.86;
  tableGroup.add(tableRing);

  // Wireframe Holographic Earth / Community Globe
  const globeGroup = new THREE.Group();
  globeGroup.position.y = 1.48;

  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.72
    })
  );
  globeGroup.add(globe);

  const globeCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 16),
    new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35
    })
  );
  globeGroup.add(globeCore);

  // Orbiting learner satellites around the community globe
  const satellites = [];
  for (let i = 0; i < 5; i++) {
    const sat = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    sat.userData = { angle: (i / 5) * Math.PI * 2, tilt: (i - 2) * 0.25 };
    satellites.push(sat);
    globeGroup.add(sat);
  }

  tableGroup.add(globeGroup);

  // Interactive hitbox for Community Globe
  const globeHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 12, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  globeHit.position.y = 1.48;
  globeHit.userData = {
    interactive: true,
    tag: 'ZONA 04 // COMUNIDAD',
    hoverTitle: 'Globo de Comunidad Educativa',
    data: COMMUNITY_GLOBE_DATA,
    focusPos: { x: zoneX, y: 2.0, z: 3.6 },
    focusLookAt: { x: zoneX, y: 1.48, z: 0.8 }
  };
  tableGroup.add(globeHit);
  interactives.push(globeHit);

  group.add(tableGroup);

  // 3 Floating Holographic Study Plaques in a semi-circle behind the table
  const studySlabs = [];
  const slabPositions = [
    { x: -2.2, y: 2.0, z: -0.75, rotY: 0.28 },
    { x: 0, y: 2.25, z: -1.15, rotY: 0 },
    { x: 2.2, y: 2.0, z: -0.75, rotY: -0.28 }
  ];

  STUDIES_DATA.forEach((study, idx) => {
    const pos = slabPositions[idx];
    const tex = createStudyPlaqueTexture(study.short, study.color);

    const slabGroup = new THREE.Group();
    slabGroup.position.set(pos.x, pos.y, pos.z);
    slabGroup.rotation.y = pos.rotY;

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 1.6, 0.07),
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.2,
        metalness: 0.35,
        emissive: new THREE.Color(study.color),
        emissiveIntensity: 0.15
      })
    );

    // Floating crystal above each plaque
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshBasicMaterial({ color: study.color, wireframe: true })
    );
    crystal.position.y = 1.05;
    slabGroup.add(slab, crystal);

    slab.userData = {
      interactive: true,
      tag: 'ZONA 04 // ESTUDIOS',
      hoverTitle: study.title,
      data: study,
      focusPos: { x: zoneX + pos.x * 0.85, y: pos.y + 0.1, z: pos.z + 3.2 },
      focusLookAt: { x: zoneX + pos.x, y: pos.y, z: pos.z }
    };

    group.add(slabGroup);
    interactives.push(slab);
    studySlabs.push({ slabGroup, crystal, baseY: pos.y, phase: idx * 1.2 });
  });

  return {
    update(time) {
      globe.rotation.y = time * 0.35;
      satellites.forEach((sat) => {
        const a = sat.userData.angle + time * 1.1;
        const r = 0.65;
        sat.position.set(
          Math.cos(a) * r,
          Math.sin(a * 1.3) * 0.22 + sat.userData.tilt * 0.3,
          Math.sin(a) * r
        );
      });

      studySlabs.forEach((s) => {
        s.slabGroup.position.y = s.baseY + Math.sin(time * 1.4 + s.phase) * 0.08;
        s.crystal.rotation.y = time * 1.1 + s.phase;
      });
    }
  };
}
