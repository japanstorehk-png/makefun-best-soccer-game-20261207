// harbour lights players module — quay squad visuals
import { P } from './pitch.js';

// Define team color palettes
const TEAM_COLORS = {
  Harbour: { fill: '#2e7d32', stroke: '#1b5e20' },
  Neon: { fill: '#2962ff', stroke: '#0d47a1' }
};

// Calculate player positions based on team side
const PLAYER_POSITIONS = {
  left: { x: P.w * 0.3, y: P.h * 0.45 },
  center: { x: P.w * 0.5, y: P.h * 0.5 },
  right: { x: P.w * 0.65, y: P.h * 0.55 }
};

// Generate squad data structure
export function createSquads() {
  // Home team: Harbour
  const home = {
    name: 'Harbour',
    color: TEAM_COLORS.Harbour.fill,
    score: 0,
    players: {
      a: { id: 'a', team: 'Harbour', x: P.w * 0.3, y: P.h * 0.45, vx: 0, vy: 0, r: 8 },
      b: { id: 'b', team: 'Harbour', x: P.w * 0.45, y: P.h * 0.5, vx: 0, vy: 0, r: 8 },
      c: { id: 'c', team: 'Harbour', x: P.w * 0.6, y: P.h * 0.55, vx: 0, vy: 0, r: 8 }
    }
  };

  // Away team: Neon
  const away = {
    name: 'Neon',
    color: TEAM_COLORS.Neon.fill,
    score: 0,
    players: {
      d: { id: 'd', team: 'Neon', x: P.w * 0.65, y: P.h * 0.45, vx: 0, vy: 0, r: 8 },
      e: { id: 'e', team: 'Neon', x: P.w * 0.75, y: P.h * 0.5, vx: 0, vy: 0, r: 8 },
      f: { id: 'f', team: 'Neon', x: P.w * 0.85, y: P.h * 0.55, vx: 0, vy: 0, r: 8 }
    }
  };

  return { home, away };
}

// Render squad players on canvas
export function drawSquad(ctx, squad) {
  for (const side of [squad.home, squad.away]) {
    for (const ply of Object.values(side.players)) {
      ctx.beginPath();
      ctx.arc(ply.x, ply.y, ply.r, 0, Math.PI * 2);
      ctx.fillStyle = side.color;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
}