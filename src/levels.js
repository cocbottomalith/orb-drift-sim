// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 500,
  playerSpeed: 7.3,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Orbit Alpha', orbs: 6, orbSpeed: 2.8, spawnRate: 1.35 },
  { id: 2, name: 'Solar Drift', orbs: 9, orbSpeed: 3.4, spawnRate: 1.6 },
  { id: 3, name: 'Pulse Core', orbs: 13, orbSpeed: 4.1, spawnRate: 1.85 },
  { id: 4, name: 'Drift Horizon', orbs: 16, orbSpeed: 4.6, spawnRate: 2.0 },
  { id: 5, name: 'Aether Edge', orbs: 19, orbSpeed: 5.0, spawnRate: 2.15 },
];
