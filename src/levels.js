// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 530,
  playerSpeed: 7.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Orbit Alpha', orbs: 6, orbSpeed: 3.0, spawnRate: 1.45 },
  { id: 2, name: 'Solar Drift', orbs: 9, orbSpeed: 3.6, spawnRate: 1.7 },
  { id: 3, name: 'Pulse Core', orbs: 13, orbSpeed: 4.3, spawnRate: 1.95 },
  { id: 4, name: 'Drift Horizon', orbs: 16, orbSpeed: 4.8, spawnRate: 2.1 },
  { id: 5, name: 'Aether Edge', orbs: 19, orbSpeed: 5.2, spawnRate: 2.25 },
];
