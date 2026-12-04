import * as THREE from 'three';
import { ZONES } from './data.js';
import { spaceAudio } from './audio.js';
import { createSpaceEnvironment } from './scene/environment.js';
import { createDeskZone } from './scene/deskZone.js';
import { createTrophiesZone } from './scene/trophiesZone.js';
import { createSkillsZone } from './scene/skillsZone.js';
import { createStudiesZone } from './scene/studiesZone.js';

const canvas = document.getElementById('space-canvas');
const loader = document.getElementById('loader');
const tooltip = document.getElementById('hover-tooltip');
const tooltipTag = document.getElementById('tooltip-tag');
const tooltipTitle = document.getElementById('tooltip-title');
const inspector = document.getElementById('inspector');
const inspectorBadge = document.getElementById('inspector-badge');
const inspectorTitle = document.getElementById('inspector-title');
const inspectorSubtitle = document.getElementById('inspector-subtitle');
const inspectorBody = document.getElementById('inspector-body');
const inspectorTags = document.getElementById('inspector-tags');
const inspectorClose = document.getElementById('inspector-close');
const zoneButtons = document.querySelectorAll('.zone-btn');
const currentZoneLabel = document.getElementById('current-zone-label');
const trackBar = document.getElementById('track-bar');
const trackFill = document.getElementById('track-fill');
const trackThumb = document.getElementById('track-thumb');
const navPrev = document.getElementById('nav-prev');
const navNext = document.getElementById('nav-next');
const audioToggle = document.getElementById('audio-toggle');
const audioIcon = document.getElementById('audio-icon');
const resetCamBtn = document.getElementById('reset-cam');

// Three.js Core Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030612);
scene.fog = new THREE.FogExp2(0x030612, 0.014);

const camera = new THREE.PerspectiveCamera(
  52,
  window.innerWidth / window.innerHeight,
  0.1,
  160
);
camera.position.set(ZONES[0].cameraPos.x, ZONES[0].cameraPos.y, ZONES[0].cameraPos.z);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

// Build 3D World & Zones
const interactives = [];
const updatables = [
  createSpaceEnvironment(scene),
  createDeskZone(scene, interactives),
  createTrophiesZone(scene, interactives),
  createSkillsZone(scene, interactives),
  createStudiesZone(scene, interactives)
];

// Camera Navigation State
const MIN_X = ZONES[0].x;
const MAX_X = ZONES[ZONES.length - 1].x;
let targetX = MIN_X;
let currentZoneIndex = 0;

let focusOverride = null; // { pos: THREE.Vector3, lookAt: THREE.Vector3 }
const currentLookAt = new THREE.Vector3(ZONES[0].lookAt.x, ZONES[0].lookAt.y, ZONES[0].lookAt.z);

// Pointer & Raycaster State
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const parallax = { x: 0, y: 0 };
let hoveredObject = null;

let isDragging = false;
let dragMoved = false;
let dragStartX = 0;
let dragStartTargetX = 0;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function goToZone(index) {
  currentZoneIndex = clamp(index, 0, ZONES.length - 1);
  targetX = ZONES[currentZoneIndex].x;
  focusOverride = null;
  inspector.classList.add('hidden');
  spaceAudio.playChime(480 + currentZoneIndex * 80);
  updateZoneUI();
}

function updateZoneUI() {
  // Determine nearest zone based on targetX
  let nearestIdx = 0;
  let minDist = Infinity;
  ZONES.forEach((z, idx) => {
    const d = Math.abs(targetX - z.x);
    if (d < minDist) {
      minDist = d;
      nearestIdx = idx;
    }
  });
  currentZoneIndex = nearestIdx;

  zoneButtons.forEach((btn, idx) => {
    btn.classList.toggle('active', idx === nearestIdx);
  });
  currentZoneLabel.textContent = ZONES[nearestIdx].label;

  const progress = ((targetX - MIN_X) / (MAX_X - MIN_X)) * 100;
  trackFill.style.width = `${progress}%`;
  trackThumb.style.left = `${progress}%`;
}

function openInspector(userData) {
  const { data, focusPos, focusLookAt } = userData;
  if (!data) return;

  inspectorBadge.textContent = data.badge || 'INSPECCIÓN 3D';
  inspectorTitle.textContent = data.title || '';
  inspectorSubtitle.textContent = data.subtitle || '';

  inspectorBody.innerHTML = '';
  if (data.description) {
    const p = document.createElement('p');
    p.textContent = data.description;
    inspectorBody.appendChild(p);
  }

  if (Array.isArray(data.stats)) {
    data.stats.forEach((st) => {
      const row = document.createElement('div');
      row.className = 'inspector-stat';
      row.innerHTML = `<span>${st.label}</span><strong>${st.value}</strong>`;
      inspectorBody.appendChild(row);
    });
  }

  inspectorTags.innerHTML = '';
  if (Array.isArray(data.tags)) {
    data.tags.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'inspector-tag';
      span.textContent = t;
      inspectorTags.appendChild(span);
    });
  }

  inspector.classList.remove('hidden');

  if (focusPos && focusLookAt) {
    focusOverride = {
      pos: new THREE.Vector3(focusPos.x, focusPos.y, focusPos.z),
      lookAt: new THREE.Vector3(focusLookAt.x, focusLookAt.y, focusLookAt.z)
    };
  }
  spaceAudio.playChime(740);
}

function closeInspector() {
  inspector.classList.add('hidden');
  focusOverride = null;
}

// Event Listeners
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Horizontal Wheel Scroll
window.addEventListener(
  'wheel',
  (e) => {
    if (inspector.contains(e.target)) return;
    focusOverride = null;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    targetX = clamp(targetX + delta * 0.015, MIN_X, MAX_X);
    updateZoneUI();
  },
  { passive: true }
);

// Drag & Hover on Canvas
canvas.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragMoved = false;
  dragStartX = e.clientX;
  dragStartTargetX = targetX;
});

window.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

  parallax.x = pointer.x * 0.35;
  parallax.y = pointer.y * 0.18;

  if (isDragging) {
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 5) {
      dragMoved = true;
      focusOverride = null;
      targetX = clamp(dragStartTargetX - dx * 0.025, MIN_X, MAX_X);
      updateZoneUI();
    }
  }

  // Tooltip follow
  if (hoveredObject) {
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY}px`;
  }
});

window.addEventListener('pointerup', () => {
  if (isDragging && !dragMoved && hoveredObject) {
    openInspector(hoveredObject.userData);
  }
  isDragging = false;
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goToZone(currentZoneIndex + 1);
  if (e.key === 'ArrowLeft') goToZone(currentZoneIndex - 1);
  if (e.key === 'Escape') closeInspector();
});

// HUD Buttons
zoneButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => goToZone(idx));
});

navPrev.addEventListener('click', () => goToZone(currentZoneIndex - 1));
navNext.addEventListener('click', () => goToZone(currentZoneIndex + 1));
inspectorClose.addEventListener('click', closeInspector);

resetCamBtn.addEventListener('click', () => {
  closeInspector();
  goToZone(currentZoneIndex);
});

audioToggle.addEventListener('click', () => {
  const on = spaceAudio.toggle();
  audioIcon.textContent = on ? '🔊' : '🔇';
});

// Clickable bottom track bar
trackBar.addEventListener('click', (e) => {
  const rect = trackBar.getBoundingClientRect();
  const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
  focusOverride = null;
  targetX = MIN_X + ratio * (MAX_X - MIN_X);
  updateZoneUI();
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  updatables.forEach((u) => u.update(elapsed));

  // Camera smooth interpolation
  if (focusOverride) {
    camera.position.lerp(focusOverride.pos, 0.065);
    currentLookAt.lerp(focusOverride.lookAt, 0.075);
  } else {
    const desiredPos = new THREE.Vector3(
      targetX + parallax.x,
      2.38 + parallax.y,
      7.55
    );
    const desiredLook = new THREE.Vector3(targetX, 1.45, 0);
    camera.position.lerp(desiredPos, 0.075);
    currentLookAt.lerp(desiredLook, 0.085);
  }
  camera.lookAt(currentLookAt);

  // Raycast for interactive 3D objects
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactives, false);
  if (hits.length > 0 && !isDragging) {
    const hit = hits[0].object;
    if (hoveredObject !== hit) {
      hoveredObject = hit;
      tooltipTag.textContent = hit.userData.tag || 'OBJETO 3D';
      tooltipTitle.textContent = hit.userData.hoverTitle || '';
      tooltip.classList.remove('hidden');
      canvas.classList.add('pointer');
    }
  } else if (hoveredObject) {
    hoveredObject = null;
    tooltip.classList.add('hidden');
    canvas.classList.remove('pointer');
  }

  renderer.render(scene, camera);
}

// Initialize UI & Hide Loader
updateZoneUI();
setTimeout(() => {
  loader.classList.add('hidden');
}, 650);

animate();
