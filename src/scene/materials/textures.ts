import * as THREE from 'three';

export interface HerringboneTextureBundle {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  dispose: () => void;
}

function makeFallbackDataTexture(r: number, g: number, b: number, srgb = true): THREE.DataTexture {
  const data = new Uint8Array([r, g, b, 255]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Deterministic PRNG so procedural architectural grain never flickers across mounts.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Procedural 512x512 Herringbone Walnut Hardwood Floor (albedo + bump + roughness).
 */
export function createHerringboneWalnutTextures(): HerringboneTextureBundle {
  if (typeof document === 'undefined') {
    const map = makeFallbackDataTexture(125, 81, 48, true);
    const bumpMap = makeFallbackDataTexture(128, 128, 128, false);
    const roughnessMap = makeFallbackDataTexture(110, 110, 110, false);
    return {
      map,
      bumpMap,
      roughnessMap,
      dispose: () => {
        map.dispose();
        bumpMap.dispose();
        roughnessMap.dispose();
      },
    };
  }

  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const actx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const palette = [
    '#8b5a36',
    '#7f5130',
    '#75492b',
    '#6e4528',
    '#845432',
    '#663e23',
  ];

  if (actx && bctx && rctx) {
    const rand = mulberry32(4207);
    actx.fillStyle = '#4a2c18';
    actx.fillRect(0, 0, size, size);

    bctx.fillStyle = '#555555';
    bctx.fillRect(0, 0, size, size);

    rctx.fillStyle = '#909090';
    rctx.fillRect(0, 0, size, size);

    // Draw herringbone planks on a rotated 45-degree sub-grid tiled cleanly
    // Using orthogonal interlocking L-herringbone cells (unit = 32px, plank = 32x128 -> 1:4 ratio)
    const unit = 32;
    const ratio = 4; // plank length = 4 * unit = 128, divides 512 cleanly!
    const cells = size / unit;

    const drawPlank = (x: number, y: number, w: number, h: number, horizontal: boolean, seedIdx: number) => {
      const tone = palette[seedIdx % palette.length];
      const pad = 1.2;

      // Wrap-safe drawing across 512 boundary
      const offsets = [
        [0, 0],
        [-size, 0],
        [size, 0],
        [0, -size],
        [0, size],
      ];

      const roughVal = Math.floor(96 + rand() * 44);
      const bumpBase = Math.floor(155 + rand() * 35);

      for (const [ox, oy] of offsets) {
        const px = x + ox + pad;
        const py = y + oy + pad;
        const pw = w - pad * 2;
        const ph = h - pad * 2;

        if (px + pw < 0 || py + ph < 0 || px > size || py > size) continue;

        actx.fillStyle = tone;
        actx.fillRect(px, py, pw, ph);

        bctx.fillStyle = `rgb(${bumpBase},${bumpBase},${bumpBase})`;
        bctx.fillRect(px, py, pw, ph);

        rctx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
        rctx.fillRect(px, py, pw, ph);

        // Subtle walnut wood grain fibers along plank direction
        const streaks = 7;
        for (let s = 0; s < streaks; s++) {
          const frac = (s + 0.5) / streaks;
          const dark = s % 2 === 0;
          actx.fillStyle = dark ? 'rgba(42, 24, 12, 0.13)' : 'rgba(214, 168, 122, 0.07)';
          bctx.fillStyle = dark ? 'rgba(90, 90, 90, 0.25)' : 'rgba(210, 210, 210, 0.18)';
          if (horizontal) {
            const gy = py + frac * ph;
            actx.fillRect(px, gy, pw, 1.4);
            bctx.fillRect(px, gy, pw, 1.2);
          } else {
            const gx = px + frac * pw;
            actx.fillRect(gx, py, 1.4, ph);
            bctx.fillRect(gx, py, 1.2, ph);
          }
        }
      }
    };

    // Standard architectural herringbone tiling on integer grid:
    // Each diagonal stair `k = c - r` alternates horizontal (4x1) and vertical (1x4) planks.
    const occupied = new Set<string>();
    let idx = 0;
    for (let r = -ratio; r < cells + ratio; r++) {
      for (let c = -ratio; c < cells + ratio; c++) {
        const key = `${ ((c % cells) + cells) % cells },${ ((r % cells) + cells) % cells }`;
        if (occupied.has(key)) continue;

        const diag = ((c + r) % 2 + 2) % 2;
        if (diag === 0) {
          // Horizontal plank spanning [c .. c + ratio - 1] at row r
          let fits = true;
          for (let k = 0; k < ratio; k++) {
            const tk = `${ (((c + k) % cells) + cells) % cells },${ ((r % cells) + cells) % cells }`;
            if (occupied.has(tk)) {
              fits = false;
              break;
            }
          }
          if (fits) {
            for (let k = 0; k < ratio; k++) {
              const tk = `${ (((c + k) % cells) + cells) % cells },${ ((r % cells) + cells) % cells }`;
              occupied.add(tk);
            }
            const wx = (((c % cells) + cells) % cells) * unit;
            const wy = (((r % cells) + cells) % cells) * unit;
            drawPlank(wx, wy, ratio * unit, unit, true, idx + Math.floor(rand() * 5));
            idx++;
          }
        } else {
          // Vertical plank spanning [r .. r + ratio - 1] at col c
          let fits = true;
          for (let k = 0; k < ratio; k++) {
            const tk = `${ ((c % cells) + cells) % cells },${ (((r + k) % cells) + cells) % cells }`;
            if (occupied.has(tk)) {
              fits = false;
              break;
            }
          }
          if (fits) {
            for (let k = 0; k < ratio; k++) {
              const tk = `${ ((c % cells) + cells) % cells },${ (((r + k) % cells) + cells) % cells }`;
              occupied.add(tk);
            }
            const wx = (((c % cells) + cells) % cells) * unit;
            const wy = (((r % cells) + cells) % cells) * unit;
            drawPlank(wx, wy, unit, ratio * unit, false, idx + Math.floor(rand() * 5));
            idx++;
          }
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 6);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(6, 6);

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Honed Cream Limestone Matte Plaster CanvasTexture (256x256).
 */
export function createLimestonePlasterTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(239, 232, 220, true);
  }

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const rand = mulberry32(1903);
    ctx.fillStyle = '#efe8dc';
    ctx.fillRect(0, 0, size, size);

    // Subtle honed travertine mineral flecks and architectural trowel veins
    for (let i = 0; i < 1400; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.6 + rand() * 2.1;
      ctx.fillStyle =
        rand() > 0.48 ? 'rgba(248, 244, 236, 0.22)' : 'rgba(205, 193, 174, 0.16)';
      ctx.fillRect(x, y, r * 2.2, r * 0.9);
    }

    // Subtle horizontal architectural stone course hairlines
    ctx.strokeStyle = 'rgba(196, 184, 165, 0.20)';
    ctx.lineWidth = 1;
    for (let y = 64; y < size; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Outdoor Cedar Plank Decking Texture (256x256) for Room 06 Connect Terrace.
 */
export function createCedarDeckTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(122, 78, 49, true);
  }

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const rand = mulberry32(8831);
    ctx.fillStyle = '#2d1b10';
    ctx.fillRect(0, 0, size, size);

    const planks = 8;
    const plankH = size / planks;
    const tones = ['#7a4e31', '#835436', '#70462b', '#7d5032'];

    for (let i = 0; i < planks; i++) {
      const y = i * plankH;
      ctx.fillStyle = tones[i % tones.length];
      ctx.fillRect(0, y + 1.5, size, plankH - 3);

      for (let g = 0; g < 10; g++) {
        const gy = y + 2 + rand() * (plankH - 4);
        ctx.fillStyle = rand() > 0.5 ? 'rgba(40, 22, 11, 0.14)' : 'rgba(218, 168, 126, 0.08)';
        ctx.fillRect(0, gy, size, 1.2);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Manicured Moss & Pine Meadow Variation Texture (256x256) — muted architectural greens.
 */
export function createMossTurfTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(35, 56, 42, true);
  }

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const rand = mulberry32(5519);
    ctx.fillStyle = '#213528';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 1800; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.2 + rand() * 3.5;
      const pick = rand();
      ctx.fillStyle =
        pick < 0.35
          ? 'rgba(25, 41, 30, 0.35)'
          : pick < 0.75
            ? 'rgba(40, 64, 48, 0.28)'
            : 'rgba(54, 78, 58, 0.18)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  return tex;
}

/**
 * Architectural Cyan Holographic Blueprint Display (1024x512) for Room 04 Innovation Studio.
 * Highlights verified project telemetry & core architecture stack.
 */
export function createBlueprintScreenTexture(
  projectTitle = 'PROTOCOL DAILY CHALLENGE',
  categoryLabel = 'REAL-TIME SYSTEMS ARCHITECTURE',
  metricBadge = '800ms -> 100ms (-87.5%) · 500 CONCURRENT USERS'
): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(14, 38, 48, true);
  }

  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep architectural slate-cyan screen base
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#07131a');
    grad.addColorStop(0.5, '#0a1c26');
    grad.addColorStop(1, '#061017');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Precision architectural drafting grid
    ctx.strokeStyle = 'rgba(92, 225, 230, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Outer technical frame & corner registration crosshairs
    ctx.strokeStyle = 'rgba(92, 225, 230, 0.48)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Header bar
    ctx.fillStyle = 'rgba(92, 225, 230, 0.10)';
    ctx.fillRect(24, 24, w - 48, 66);

    ctx.fillStyle = '#5ce1e6';
    ctx.font = '600 15px monospace';
    ctx.fillText(`STUDIO BLUEPRINT // ${categoryLabel.toUpperCase()}`, 46, 52);

    ctx.fillStyle = '#f5f0e6';
    ctx.font = '700 24px sans-serif';
    ctx.fillText(projectTitle.toUpperCase().slice(0, 46), 46, 79);

    ctx.fillStyle = '#e2c286';
    ctx.font = '600 14px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(metricBadge.toUpperCase().slice(0, 48), w - 46, 62);
    ctx.textAlign = 'left';

    // Architectural System Topology Diagram (Client -> Edge Gateway -> FastAPI/Node/ML Core -> Data/Cache)
    const nodes = [
      { x: 145, y: 245, title: 'CLIENT / UI', sub: 'Angular · React · Next' },
      { x: 385, y: 185, title: 'API & WS GATEWAY', sub: 'FastAPI · REST · WS' },
      { x: 385, y: 325, title: 'AI / ML PIPELINE', sub: 'Python · Transformers' },
      { x: 645, y: 185, title: 'LOW-LATENCY CACHE', sub: 'Redis · Atomic Ops' },
      { x: 645, y: 325, title: 'PERSISTENCE LAYER', sub: 'PostgreSQL · MongoDB' },
      { x: 875, y: 255, title: 'CLOUD RUNTIME', sub: 'Docker · K8s · AWS' },
    ];

    const links: [number, number][] = [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 4],
      [3, 5],
      [4, 5],
    ];

    ctx.strokeStyle = 'rgba(92, 225, 230, 0.55)';
    ctx.lineWidth = 2;
    for (const [a, b] of links) {
      const na = nodes[a];
      const nb = nodes[b];
      ctx.beginPath();
      ctx.moveTo(na.x + 76, na.y);
      const midX = (na.x + 76 + nb.x - 76) * 0.5;
      ctx.bezierCurveTo(midX, na.y, midX, nb.y, nb.x - 76, nb.y);
      ctx.stroke();
    }

    for (const node of nodes) {
      ctx.fillStyle = 'rgba(8, 24, 34, 0.92)';
      ctx.strokeStyle = '#5ce1e6';
      ctx.lineWidth = 1.8;
      ctx.fillRect(node.x - 84, node.y - 34, 168, 68);
      ctx.strokeRect(node.x - 84, node.y - 34, 168, 68);

      ctx.fillStyle = '#f5f0e6';
      ctx.font = '700 13px monospace';
      ctx.fillText(node.title, node.x - 72, node.y - 7);

      ctx.fillStyle = '#8ce0ea';
      ctx.font = '400 12px sans-serif';
      ctx.fillText(node.sub, node.x - 72, node.y + 16);
    }

    // Footer telemetry ruler
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.35)';
    ctx.beginPath();
    ctx.moveTo(46, h - 62);
    ctx.lineTo(w - 46, h - 62);
    ctx.stroke();

    ctx.fillStyle = '#cfc3b0';
    ctx.font = '500 13px monospace';
    ctx.fillText(
      'STACK // PYTHON · FASTAPI · ANGULAR · TYPESCRIPT · JAVA · POSTGRESQL · MONGODB · REDIS',
      46,
      h - 38
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Illuminated 7-Stage Skills Timeline Projection Table Surface (1024x512) for Room 05 Skills.
 */
export function createPipelineTableTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(11, 14, 23, true);
  }

  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    // Subtle millimeter architectural grid
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Perimeter champagne inlay border
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // 7 Balanced Nodes matching world table X:[3.0..7.8] (4.8m), Z:[-7.4..-5.4] (2.0m)
    // North (4): 3.45, 4.75, 6.05, 7.35 -> normalized U: 0.09375, 0.36458, 0.63542, 0.90625
    // South (3): 6.70, 5.40, 4.10       -> normalized U: 0.77083, 0.50000, 0.22917
    const northXs = [0.09375, 0.36458, 0.63542, 0.90625].map((u) => u * w);
    const southXs = [0.77083, 0.5, 0.22917].map((u) => u * w);
    const yNorth = 0.225 * h;
    const ySouth = 0.775 * h;

    // Return loop dashed (07 -> 01)
    ctx.strokeStyle = 'rgba(92, 225, 230, 0.32)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(southXs[2], ySouth);
    ctx.lineTo(northXs[0], yNorth);
    ctx.stroke();
    ctx.setLineDash([]);

    // Primary serpentine skills bus (01 -> 02 -> 03 -> 04 -> 05 -> 06 -> 07)
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(northXs[0], yNorth);
    ctx.lineTo(northXs[3], yNorth);
    ctx.lineTo(southXs[0], ySouth);
    ctx.lineTo(southXs[2], ySouth);
    ctx.stroke();

    const labelsNorth = ['01 LANG & CS', '02 FULL-STACK', '03 DATA & DB', '04 AI & GENAI'];
    const labelsSouth = ['05 AI TOOLS', '06 SYS DESIGN', '07 CLOUD & DEVOPS'];

    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(northXs[i], yNorth, 28, 0, Math.PI * 2);
      ctx.strokeStyle = i === 1 ? 'rgba(92, 225, 230, 0.7)' : i === 3 ? 'rgba(184, 164, 255, 0.75)' : 'rgba(226, 194, 134, 0.68)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = i === 1 ? '#5ce1e6' : i === 3 ? '#b8a4ff' : '#e2c286';
      ctx.font = '600 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(labelsNorth[i], northXs[i], yNorth - 38);
    }

    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(southXs[i], ySouth, 28, 0, Math.PI * 2);
      ctx.strokeStyle = i === 2 ? 'rgba(92, 225, 230, 0.78)' : i === 0 ? 'rgba(184, 164, 255, 0.75)' : 'rgba(226, 194, 134, 0.68)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = i === 2 ? '#5ce1e6' : i === 0 ? '#b8a4ff' : '#e2c286';
      ctx.font = '600 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(labelsSouth[i], southXs[i], ySouth + 48);
    }

    ctx.fillStyle = 'rgba(245, 240, 230, 0.72)';
    ctx.font = '600 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MY SKILLS TIMELINE  ·  7 CORE TECHNICAL DOMAINS', w * 0.5, h * 0.5 + 5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Architectural Studio Identity Plaque (512x640) replacing the in-room photo inside Room 01 Welcome Foyer.
 */
export function createStudioIdentityPlaqueTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(11, 14, 23, true);
  }

  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte obsidian gradient background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#090d16');
    grad.addColorStop(1, '#121829');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Delicate architectural grid lines
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 32; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Inner brass drafting frame
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.48)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    // Top studio index label
    ctx.fillStyle = 'rgba(92, 225, 230, 0.85)';
    ctx.font = '600 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ROOM 01 · WELCOME FOYER', w / 2, 78);

    // Central geometric orbital crest
    ctx.save();
    ctx.translate(w / 2, 250);
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(92, 225, 230, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 122, 46, -0.45, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, 122, 46, 0.45, 0, Math.PI * 2);
    ctx.stroke();

    // Monogram
    ctx.fillStyle = '#f5f0e6';
    ctx.font = '700 84px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KN', 0, 4);
    ctx.restore();

    // Owner name & discipline
    ctx.fillStyle = '#f5f0e6';
    ctx.font = '700 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KHUSHI NATARAJ', w / 2, 412);

    ctx.strokeStyle = 'rgba(226, 194, 134, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(116, 438);
    ctx.lineTo(w - 116, 438);
    ctx.stroke();

    ctx.fillStyle = '#e2c286';
    ctx.font = '600 16px monospace';
    ctx.fillText('CLOUD · AI · FULL-STACK', w / 2, 474);

    ctx.fillStyle = 'rgba(207, 195, 176, 0.85)';
    ctx.font = '500 14px monospace';
    ctx.fillText('B.M.S.C.E. · BENGALURU, IN', w / 2, 514);

    // Subtle metric tags at base
    ctx.fillStyle = 'rgba(92, 225, 230, 0.8)';
    ctx.font = '500 13px monospace';
    ctx.fillText('9.65 CGPA  ·  DISPLACE #4  ·  8 BUILDS', w / 2, 574);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Dignified Monogram Portrait Fallback Texture (512x640) so Welcome Foyer portrait never flashes white or crashes WebGL.
 */
export function createPortraitFallbackTexture(): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(17, 22, 36, true);
  }

  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#141a2b');
    grad.addColorStop(1, '#090c14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(226, 194, 134, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    ctx.beginPath();
    ctx.arc(w / 2, h / 2 - 30, 110, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#f3dfb9';
    ctx.font = '600 72px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KN', w / 2, h / 2 - 6);

    ctx.fillStyle = '#f5f0e6';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('KHUSHI NATARAJ', w / 2, h - 110);

    ctx.fillStyle = '#cfc3b0';
    ctx.font = '500 14px monospace';
    ctx.fillText('CLOUD · AI RESEARCH · FULL-STACK', w / 2, h - 78);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Framed Certificate Plaque Texture (512x384) for Room 02 Personal Study North Wall.
 */
export function createCertificatePlaqueTexture(
  title: string,
  issuer: string,
  validityLabel: string
): THREE.Texture {
  if (typeof document === 'undefined') {
    return makeFallbackDataTexture(240, 234, 222, true);
  }

  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Warm museum archival mat + obsidian inner plaque
    ctx.fillStyle = '#efe8dc';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#0e1320';
    ctx.fillRect(26, 26, w - 52, h - 52);

    ctx.strokeStyle = '#e2c286';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(38, 38, w - 76, h - 76);

    // Issuer header
    ctx.fillStyle = '#e2c286';
    ctx.font = '700 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(issuer.toUpperCase(), w / 2, 92);

    // Decorative brass rule
    ctx.strokeStyle = 'rgba(226, 194, 134, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(110, 112);
    ctx.lineTo(w - 110, 112);
    ctx.stroke();

    // Word-wrapped certificate title
    ctx.fillStyle = '#f5f0e6';
    ctx.font = '700 24px sans-serif';
    const words = title.split(' ');
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (candidate.length > 22 && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);

    const startY = lines.length === 1 ? 195 : 175;
    lines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, w / 2, startY + idx * 34);
    });

    // Validity & verified seal
    ctx.fillStyle = '#cfc3b0';
    ctx.font = '500 14px monospace';
    ctx.fillText(validityLabel.slice(0, 38), w / 2, h - 82);

    // Embossed gold seal emblem
    ctx.beginPath();
    ctx.arc(w / 2, h - 54, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#c9a259';
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
