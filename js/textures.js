import * as THREE from 'three';

/**
 * Creates a futuristic glowing grid texture for the space station floor.
 */
export function createFloorGridTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#060b1c';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle metallic tile gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.7)');
  grad.addColorStop(1, 'rgba(3, 6, 18, 0.9)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Sub-grid
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Major glowing border
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 509, 509);

  // Corner tech nodes
  ctx.fillStyle = 'rgba(139, 92, 246, 0.6)';
  ctx.fillRect(0, 0, 10, 10);
  ctx.fillRect(502, 0, 10, 10);
  ctx.fillRect(0, 502, 10, 10);
  ctx.fillRect(502, 502, 10, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a live animated CanvasTexture for the central coding monitor.
 */
export function createLiveCodeScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    { text: '// ELIARROYO // ORBITAL LEARNING LAB', color: '#64748b' },
    { text: 'import { SpaceOffice, Community } from "@eliarroyo/core";', color: '#c084fc' },
    { text: '', color: '#fff' },
    { text: 'const mission = new SpaceOffice({', color: '#38bdf8' },
    { text: '  creator: "EliArroyo",', color: '#fbbf24' },
    { text: '  mode: "3D_INTERACTIVE_LEARNING",', color: '#34d399' },
    { text: '  community: true,', color: '#f472b6' },
    { text: '});', color: '#38bdf8' },
    { text: '', color: '#fff' },
    { text: 'async function teachAndBuild(learners) {', color: '#00f0ff' },
    { text: '  for (const dev of learners) {', color: '#e2e8f0' },
    { text: '    await dev.levelUp(["JS", "Three.js", "Git"]);', color: '#34d399' },
    { text: '    mission.launchProject(dev.portfolio);', color: '#fbbf24' },
    { text: '  }', color: '#e2e8f0' },
    { text: '  return "ORBIT ACHIEVED ✓";', color: '#00f0ff' },
    { text: '}', color: '#00f0ff' }
  ];

  let cursorTick = 0;

  function update(time) {
    cursorTick = time;
    // Background
    ctx.fillStyle = '#050b1a';
    ctx.fillRect(0, 0, 640, 400);

    // Top bar
    ctx.fillStyle = '#0d1730';
    ctx.fillRect(0, 0, 640, 34);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(18, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(36, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(54, 17, 5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('space-office.ts — EliArroyo IDE', 80, 21);

    // Typing progress loop
    const totalChars = lines.reduce((acc, l) => acc + l.text.length, 0);
    const speed = 28;
    const activeChars = Math.floor((cursorTick * speed) % (totalChars + 50));

    let remaining = activeChars;
    ctx.font = '15px monospace';

    lines.forEach((line, idx) => {
      const y = 62 + idx * 20;
      ctx.fillStyle = '#334155';
      ctx.fillText(String(idx + 1).padStart(2, '0'), 14, y);

      if (remaining > 0) {
        const slice = line.text.slice(0, remaining);
        ctx.fillStyle = line.color;
        ctx.fillText(slice, 46, y);

        if (remaining <= line.text.length && Math.floor(cursorTick * 3) % 2 === 0) {
          const w = ctx.measureText(slice).width;
          ctx.fillStyle = '#00f0ff';
          ctx.fillRect(46 + w + 2, y - 13, 8, 16);
        }
        remaining -= line.text.length;
      }
    });

    // Bottom status bar
    ctx.fillStyle = 'rgba(0, 240, 255, 0.14)';
    ctx.fillRect(0, 372, 640, 28);
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('● LIVE STREAMING CODE   |   BRANCH: main   |   COMUNIDAD: ONLINE', 16, 390);

    texture.needsUpdate = true;
  }

  update(0);
  return { texture, update };
}

/**
 * Creates a holographic side monitor texture (Community or Telemetry).
 */
export function createSideMonitorTexture(type = 'community') {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#060d20';
  ctx.fillRect(0, 0, 420, 300);

  ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, 408, 288);

  if (type === 'community') {
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('COMUNIDAD EDUCATIVA', 24, 42);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px monospace';
    ctx.fillText('MENTORÍAS ACTIVAS: EN ÓRBITA', 24, 72);

    // Bars
    const bars = [
      { label: 'Proyectos Web', val: 0.88, col: '#00f0ff' },
      { label: 'Gráficos 3D', val: 0.76, col: '#8b5cf6' },
      { label: 'Git & GitHub', val: 0.94, col: '#fbbf24' },
      { label: 'Retos en Vivo', val: 0.82, col: '#ec4899' }
    ];

    bars.forEach((b, i) => {
      const y = 110 + i * 44;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '14px sans-serif';
      ctx.fillText(b.label, 24, y);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(24, y + 8, 372, 12);
      ctx.fillStyle = b.col;
      ctx.fillRect(24, y + 8, 372 * b.val, 12);
    });
  } else {
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('TELEMETRÍA & GIT GRAPH', 24, 42);

    // Draw stylized git branch graph
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(60, 80);
    ctx.lineTo(60, 260);
    ctx.stroke();

    ctx.strokeStyle = '#ec4899';
    ctx.beginPath();
    ctx.moveTo(60, 110);
    ctx.bezierCurveTo(120, 110, 120, 150, 120, 190);
    ctx.bezierCurveTo(120, 220, 60, 220, 60, 240);
    ctx.stroke();

    const commits = [
      { x: 60, y: 85, txt: 'init: space-office-3d', c: '#00f0ff' },
      { x: 120, y: 145, txt: 'feat: avatar & desk', c: '#ec4899' },
      { x: 120, y: 185, txt: 'feat: trophies & skills', c: '#ec4899' },
      { x: 60, y: 245, txt: 'deploy: github pages', c: '#22c55e' }
    ];

    commits.forEach((cm) => {
      ctx.fillStyle = cm.c;
      ctx.beginPath();
      ctx.arc(cm.x, cm.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '13px monospace';
      ctx.fillText(cm.txt, 155, cm.y + 4);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a glowing badge texture for 3D skill cubes.
 */
export function createSkillBadgeTexture(label, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#070e24';
  ctx.fillRect(0, 0, 256, 256);

  // Outer neon frame
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 232, 232);

  // Inner subtle glow circle
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 100);
  grad.addColorStop(0, `${accentHex}44`);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(16, 16, 224, 224);

  // Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a holographic plaque texture for 3D study slabs.
 */
export function createStudyPlaqueTexture(titleText, accentColorNum) {
  const hex = '#' + accentColorNum.toString(16).padStart(6, '0');
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#060c1f';
  ctx.fillRect(0, 0, 320, 420);

  ctx.strokeStyle = hex;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 300, 400);

  // Header strip
  ctx.fillStyle = `${hex}33`;
  ctx.fillRect(14, 14, 292, 56);

  ctx.fillStyle = hex;
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ARCHIVO DE ESTUDIOS', 160, 48);

  // Decorative circuit lines
  ctx.strokeStyle = `${hex}55`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, 110);
  ctx.lineTo(280, 110);
  ctx.moveTo(40, 330);
  ctx.lineTo(280, 330);
  ctx.stroke();

  // Multi-line title
  const lines = titleText.split('\n');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px Orbitron, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillText(line, 160, 200 + i * 40);
  });

  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px sans-serif';
  ctx.fillText('CLIC PARA INSPECCIONAR', 160, 372);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a holographic nameplate texture for the desk.
 */
export function createNameplateTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(4, 12, 30, 0.9)';
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ELIARROYO', 256, 58);

  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('DEV • MENTOR • COMUNIDAD EDUCATIVA', 256, 96);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
