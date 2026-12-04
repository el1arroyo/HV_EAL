import * as THREE from 'three';
import { createFloorGridTexture } from '../textures.js';

export function createSpaceEnvironment(scene) {
  const group = new THREE.Group();
  scene.add(group);

  // Ambient & directional space lighting
  const ambient = new THREE.AmbientLight(0x8aa4ff, 0.75);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.45);
  keyLight.position.set(6, 12, 10);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.1);
  rimLight.position.set(-14, 6, -8);
  scene.add(rimLight);

  // Deep space starfield
  const starCount = 2200;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0x00f0ff),
    new THREE.Color(0xa78bfa),
    new THREE.Color(0xfde68a)
  ];

  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 140;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 70 + 6;
    starPos[i * 3 + 2] = -12 - Math.random() * 75;

    const c = palette[Math.floor(Math.random() * palette.length)];
    starColors[i * 3] = c.r;
    starColors[i * 3 + 1] = c.g;
    starColors[i * 3 + 2] = c.b;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.16,
    vertexColors: true,
    transparent: true,
    opacity: 0.9
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // Ringed Exoplanet outside the panoramic window
  const planetGroup = new THREE.Group();
  planetGroup.position.set(4, 6.2, -26);

  const planetGeo = new THREE.SphereGeometry(4.6, 48, 48);
  const planetMat = new THREE.MeshStandardMaterial({
    color: 0x1e1b4b,
    emissive: 0x312e81,
    emissiveIntensity: 0.45,
    roughness: 0.55,
    metalness: 0.2
  });
  const planet = new THREE.Mesh(planetGeo, planetMat);
  planetGroup.add(planet);

  // Atmospheric glow halo
  const haloGeo = new THREE.SphereGeometry(4.95, 32, 32);
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.12,
    side: THREE.BackSide
  });
  planetGroup.add(new THREE.Mesh(haloGeo, haloMat));

  // Planet rings
  const ringGeo = new THREE.RingGeometry(6.2, 9.4, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.28
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.42;
  ring.rotation.y = Math.PI * 0.12;
  planetGroup.add(ring);

  const ring2Geo = new THREE.RingGeometry(9.8, 10.6, 64);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.2
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.copy(ring.rotation);
  planetGroup.add(ring2);

  group.add(planetGroup);

  // Distant Moon / Dwarf Planet
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x0f172a,
      roughness: 0.85
    })
  );
  moon.position.set(-18, 7.5, -22);
  group.add(moon);

  // Floating low-poly asteroids in deep space
  const asteroids = [];
  const astGeo = new THREE.DodecahedronGeometry(0.35, 0);
  const astMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.8,
    metalness: 0.25
  });
  for (let i = 0; i < 16; i++) {
    const ast = new THREE.Mesh(astGeo, astMat);
    ast.position.set(
      (Math.random() - 0.5) * 56,
      1.5 + Math.random() * 8,
      -8 - Math.random() * 16
    );
    const s = 0.5 + Math.random() * 1.3;
    ast.scale.set(s, s * 0.8, s);
    ast.userData = {
      rotSpeed: (Math.random() - 0.5) * 0.5,
      baseY: ast.position.y,
      phase: Math.random() * Math.PI * 2
    };
    asteroids.push(ast);
    group.add(ast);
  }

  // Space Station Deck Floor (48 units wide along X)
  const floorTex = createFloorGridTexture();
  const floorGeo = new THREE.PlaneGeometry(52, 12);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.25,
    metalness: 0.75
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  group.add(floor);

  // Glowing front & back deck trim rails
  const railGeo = new THREE.BoxGeometry(52, 0.08, 0.14);
  const cyanRailMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const violetRailMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6 });

  const backRail = new THREE.Mesh(railGeo, cyanRailMat);
  backRail.position.set(0, 0.04, -5.2);
  group.add(backRail);

  const frontRail = new THREE.Mesh(railGeo, violetRailMat);
  frontRail.position.set(0, 0.04, 5.2);
  group.add(frontRail);

  // Futuristic Panoramic Window Mullions / Station Ribs framing the 4 zones
  const pillarPositions = [-21, -10, 0, 10, 21];
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.85,
    roughness: 0.25
  });
  const neonStripMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

  pillarPositions.forEach((px) => {
    // Vertical back rib
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 6.2, 0.5), pillarMat);
    rib.position.set(px, 3.1, -5.3);
    group.add(rib);

    // Overhead arch beam
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 10.6), pillarMat);
    beam.position.set(px, 6.1, 0);
    group.add(beam);

    // Glowing inner neon strip on the rib
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 5.6, 0.08), neonStripMat);
    strip.position.set(px, 3.0, -5.02);
    group.add(strip);
  });

  // Subtle ceiling frame bar
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(52, 0.28, 0.45), pillarMat);
  topBeam.position.set(0, 6.2, -5.3);
  group.add(topBeam);

  // Ambient floating energy motes inside the station
  const moteCount = 120;
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 44;
    motePos[i * 3 + 1] = 0.3 + Math.random() * 4.5;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.055,
    transparent: true,
    opacity: 0.55
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  return {
    update(time) {
      planet.rotation.y = time * 0.03;
      stars.rotation.y = Math.sin(time * 0.02) * 0.015;
      motes.position.y = Math.sin(time * 0.6) * 0.08;

      asteroids.forEach((ast) => {
        ast.rotation.x += ast.userData.rotSpeed * 0.01;
        ast.rotation.y += ast.userData.rotSpeed * 0.015;
        ast.position.y = ast.userData.baseY + Math.sin(time + ast.userData.phase) * 0.15;
      });
    }
  };
}
