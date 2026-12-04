import * as THREE from 'three';
import { PROFILE_DATA } from '../data.js';
import {
  createLiveCodeScreen,
  createNameplateTexture,
  createSideMonitorTexture
} from '../textures.js';

export function createDeskZone(scene, interactives) {
  const zoneX = -15;
  const group = new THREE.Group();
  group.position.set(zoneX, 0, 0);
  scene.add(group);

  // Zone floor platform ring
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x0b142c,
    metalness: 0.7,
    roughness: 0.3
  });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 0.1, 48), padMat);
  pad.position.set(0, 0.05, 0);
  group.add(pad);

  const padRing = new THREE.Mesh(
    new THREE.RingGeometry(3.65, 3.76, 48),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide })
  );
  padRing.rotation.x = -Math.PI / 2;
  padRing.position.y = 0.02;
  group.add(padRing);

  // Zone local spotlight
  const spot = new THREE.PointLight(0x00f0ff, 3.2, 10);
  spot.position.set(0, 3.6, 1.5);
  group.add(spot);

  // Futuristic Desk
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, 0, -0.35);

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x162038,
    metalness: 0.85,
    roughness: 0.22
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.32,
    roughness: 0.1,
    metalness: 0.1
  });

  // Desk tabletop
  const topBase = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.1, 1.45), metalMat);
  topBase.position.y = 1.0;
  deskGroup.add(topBase);

  const glassTop = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.03, 1.3), glassMat);
  glassTop.position.y = 1.07;
  deskGroup.add(glassTop);

  // Neon desk edge
  const deskNeon = new THREE.Mesh(
    new THREE.BoxGeometry(3.62, 0.03, 1.47),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  deskNeon.position.y = 1.0;
  deskGroup.add(deskNeon);

  // Desk angled legs
  [-1.45, 1.45].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.9), metalMat);
    leg.position.set(lx, 0.5, 0);
    deskGroup.add(leg);
  });

  // Glowing mechanical keyboard
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.04, 0.32),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.45
    })
  );
  keyboard.position.set(0, 1.1, 0.25);
  deskGroup.add(keyboard);

  // Floating Nameplate on front of desk
  const nameplate = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 0.4),
    new THREE.MeshBasicMaterial({
      map: createNameplateTexture(),
      transparent: true,
      side: THREE.DoubleSide
    })
  );
  nameplate.position.set(0, 0.68, 0.76);
  deskGroup.add(nameplate);

  // Coffee Mug + Steam
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.07, 0.16, 16),
    new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.4
    })
  );
  mug.position.set(1.15, 1.16, 0.28);
  deskGroup.add(mug);

  const steamParticles = [];
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.45
  });
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), steamMat);
    sp.position.set(1.15, 1.28 + i * 0.09, 0.28);
    sp.userData = { offset: i * 1.4 };
    steamParticles.push(sp);
    deskGroup.add(sp);
  }

  group.add(deskGroup);

  // 3 Curved Floating Holographic Monitors
  const monitorsGroup = new THREE.Group();
  monitorsGroup.position.set(0, 1.75, -0.75);

  const liveCode = createLiveCodeScreen();
  const centerScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.02),
    new THREE.MeshBasicMaterial({ map: liveCode.texture, side: THREE.DoubleSide })
  );
  monitorsGroup.add(centerScreen);

  // Monitor frame glow
  const centerFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 1.09, 0.04),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.25
    })
  );
  centerFrame.position.z = -0.03;
  monitorsGroup.add(centerFrame);

  // Left Monitor (Community)
  const leftScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.84),
    new THREE.MeshBasicMaterial({
      map: createSideMonitorTexture('community'),
      side: THREE.DoubleSide
    })
  );
  leftScreen.position.set(-1.55, -0.02, 0.28);
  leftScreen.rotation.y = 0.36;
  monitorsGroup.add(leftScreen);

  // Right Monitor (Git & Telemetry)
  const rightScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.84),
    new THREE.MeshBasicMaterial({
      map: createSideMonitorTexture('telemetry'),
      side: THREE.DoubleSide
    })
  );
  rightScreen.position.set(1.55, -0.02, 0.28);
  rightScreen.rotation.y = -0.36;
  monitorsGroup.add(rightScreen);

  group.add(monitorsGroup);

  // Register monitors as interactive
  [centerScreen, leftScreen, rightScreen].forEach((m) => {
    m.userData = {
      interactive: true,
      tag: 'ZONA 01 // PANTALLAS',
      hoverTitle: 'Monitores Holográficos de Código',
      data: PROFILE_DATA.monitors,
      focusPos: { x: zoneX, y: 2.05, z: 4.3 },
      focusLookAt: { x: zoneX, y: 1.75, z: -0.6 }
    };
    interactives.push(m);
  });

  // Zero-G Ergonomic Chair + Stylized Developer Avatar ("EliArroyo")
  // Positioned slightly to the front-right angled toward the monitors so the user sees him coding!
  const avatarStation = new THREE.Group();
  avatarStation.position.set(0, 0, 0.72);

  // Hovering Chair
  const chairMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.7,
    roughness: 0.3
  });
  const chairBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.08, 24), chairMat);
  chairBase.position.y = 0.08;
  avatarStation.add(chairBase);

  const chairGlow = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.018, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
  );
  chairGlow.rotation.x = Math.PI / 2;
  chairGlow.position.y = 0.14;
  avatarStation.add(chairGlow);

  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.56), chairMat);
  chairSeat.position.y = 0.62;
  avatarStation.add(chairSeat);

  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.85, 0.1), chairMat);
  chairBack.position.set(0, 1.08, 0.26);
  chairBack.rotation.x = 0.08;
  avatarStation.add(chairBack);

  // Developer Avatar
  const avatar = new THREE.Group();
  avatar.position.set(0, 0.68, 0.02);

  const hoodieMat = new THREE.MeshStandardMaterial({
    color: 0x312e81,
    roughness: 0.55,
    metalness: 0.15
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf1c27d,
    roughness: 0.65
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.7
  });

  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.62, 16), hoodieMat);
  torso.position.y = 0.35;
  avatar.add(torso);

  // Glowing chest emblem
  const emblem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.06, 0),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  emblem.position.set(0, 0.42, -0.22);
  avatar.add(emblem);

  // Head group
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.82, -0.02);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), skinMat);
  headGroup.add(head);

  // Stylized hair / cap
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  hair.position.y = 0.02;
  hair.rotation.x = 0.15;
  headGroup.add(hair);

  // Futuristic glowing visor glasses (facing -Z toward monitors)
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.075, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  visor.position.set(0, 0.02, -0.18);
  headGroup.add(visor);

  avatar.add(headGroup);

  // Animated Typing Arms (reaching forward -Z toward keyboard)
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.27, 0.54, 0);
  const leftArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.48, 12), hoodieMat);
  leftArmMesh.rotation.x = Math.PI * 0.42;
  leftArmMesh.position.set(0, -0.08, -0.22);
  leftArm.add(leftArmMesh);
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), skinMat);
  leftHand.position.set(0.04, -0.14, -0.44);
  leftArm.add(leftHand);
  avatar.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.27, 0.54, 0);
  const rightArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.48, 12), hoodieMat);
  rightArmMesh.rotation.x = Math.PI * 0.42;
  rightArmMesh.position.set(0, -0.08, -0.22);
  rightArm.add(rightArmMesh);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), skinMat);
  rightHand.position.set(-0.04, -0.14, -0.44);
  rightArm.add(rightHand);
  avatar.add(rightArm);

  // Legs
  [-0.12, 0.12].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.48, 12), pantsMat);
    leg.rotation.x = Math.PI * 0.45;
    leg.position.set(lx, 0.02, -0.22);
    avatar.add(leg);
  });

  avatarStation.add(avatar);
  group.add(avatarStation);

  // Make desk & avatar clickable
  [topBase, glassTop, torso, head].forEach((obj) => {
    obj.userData = {
      interactive: true,
      tag: 'ZONA 01 // MARCA PERSONAL',
      hoverTitle: 'EliArroyo — Programando en Órbita',
      data: PROFILE_DATA.desk,
      focusPos: { x: zoneX + 1.4, y: 2.25, z: 4.8 },
      focusLookAt: { x: zoneX, y: 1.35, z: -0.1 }
    };
    interactives.push(obj);
  });

  return {
    update(time) {
      liveCode.update(time);

      // Typing animation
      leftArm.rotation.x = Math.sin(time * 14) * 0.08;
      rightArm.rotation.x = Math.cos(time * 16) * 0.08;

      // Subtle head & breathing motion
      headGroup.rotation.y = Math.sin(time * 0.9) * 0.12;
      headGroup.rotation.x = Math.sin(time * 1.4) * 0.04 - 0.05;
      avatar.position.y = 0.68 + Math.sin(time * 2.2) * 0.015;

      // Floating monitors subtle bob
      monitorsGroup.position.y = 1.75 + Math.sin(time * 1.5) * 0.03;

      // Coffee steam
      steamParticles.forEach((sp) => {
        const cycle = (time * 0.6 + sp.userData.offset) % 1;
        sp.position.y = 1.25 + cycle * 0.45;
        sp.scale.setScalar(0.7 + cycle * 0.9);
      });
    }
  };
}
