import * as THREE from 'three';
import { SKILLS_DATA } from '../data.js';
import { createSkillBadgeTexture } from '../textures.js';

export function createSkillsZone(scene, interactives) {
  const zoneX = 5;
  const group = new THREE.Group();
  group.position.set(zoneX, 0, 0);
  scene.add(group);

  const spot = new THREE.PointLight(0x8b5cf6, 3.2, 11);
  spot.position.set(0, 3.8, 1.8);
  group.add(spot);

  // Base Projector Platform
  const projector = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.35, 0.24, 32),
    new THREE.MeshStandardMaterial({
      color: 0x111a33,
      metalness: 0.85,
      roughness: 0.2
    })
  );
  projector.position.y = 0.12;
  group.add(projector);

  const projectorRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.03, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  projectorRing.rotation.x = Math.PI / 2;
  projectorRing.position.y = 0.25;
  group.add(projectorRing);

  // Central Holographic Core
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 1.85, 0);

  const coreMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.48, 1),
    new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.8,
      wireframe: true
    })
  );
  coreGroup.add(coreMesh);

  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  coreGroup.add(innerCore);

  // Gyroscope Orbital Rings
  const gyro1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.85, 0.018, 10, 48),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.65 })
  );
  const gyro2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.05, 0.015, 10, 48),
    new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.55 })
  );
  gyro2.rotation.x = Math.PI / 2.6;
  coreGroup.add(gyro1, gyro2);
  group.add(coreGroup);

  // Orbiting 3D Skill Cubes
  const skillNodes = [];
  const radius = 2.35;

  SKILLS_DATA.forEach((skill, idx) => {
    const angle = (idx / SKILLS_DATA.length) * Math.PI * 2;
    const tex = createSkillBadgeTexture(skill.short, skill.color);

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.68, 0.68),
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.2,
        metalness: 0.45,
        emissive: new THREE.Color(skill.color),
        emissiveIntensity: 0.14
      })
    );

    const yOffset = idx % 2 === 0 ? 0.35 : -0.3;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * (radius * 0.65);
    const y = 1.85 + yOffset;
    cube.position.set(x, y, z);

    // Connection beam from core to skill cube
    const beamGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 1.85, 0),
      new THREE.Vector3(x, y, z)
    ]);
    const beamMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(skill.color),
      transparent: true,
      opacity: 0.45
    });
    const beam = new THREE.Line(beamGeo, beamMat);
    group.add(beam);

    cube.userData = {
      interactive: true,
      tag: 'ZONA 03 // HABILIDAD',
      hoverTitle: skill.title,
      data: skill,
      focusPos: { x: zoneX + x * 0.75, y: y + 0.35, z: z + 3.2 },
      focusLookAt: { x: zoneX + x, y, z }
    };

    group.add(cube);
    interactives.push(cube);
    skillNodes.push({ cube, beam, angle, yOffset, baseRadius: radius });
  });

  return {
    update(time) {
      coreMesh.rotation.y = time * 0.6;
      coreMesh.rotation.x = time * 0.35;
      gyro1.rotation.y = time * 0.8;
      gyro1.rotation.x = Math.sin(time * 0.5) * 0.5;
      gyro2.rotation.z = -time * 0.65;

      skillNodes.forEach((node, idx) => {
        const a = node.angle + time * 0.22;
        const nx = Math.cos(a) * node.baseRadius;
        const nz = Math.sin(a) * (node.baseRadius * 0.65);
        const ny = 1.85 + node.yOffset + Math.sin(time * 1.8 + idx) * 0.12;

        node.cube.position.set(nx, ny, nz);
        node.cube.rotation.y = Math.sin(time * 0.8 + idx) * 0.35;

        // Update beam endpoint
        const positions = node.beam.geometry.attributes.position.array;
        positions[3] = nx;
        positions[4] = ny;
        positions[5] = nz;
        node.beam.geometry.attributes.position.needsUpdate = true;

        // Update focus target dynamically
        node.cube.userData.focusPos = { x: zoneX + nx * 0.7, y: ny + 0.3, z: nz + 3.1 };
        node.cube.userData.focusLookAt = { x: zoneX + nx, y: ny, z: nz };
      });
    }
  };
}
