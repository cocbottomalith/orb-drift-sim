// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 510,
  playerSpeed: 7.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Orbit Alpha', orbs: 6, orbSpeed: 2.9, spawnRate: 1.4 },
  { id: 2, name: 'Solar Drift', orbs: 9, orbSpeed: 3.5, spawnRate: 1.65 },
  { id: 3, name: 'Pulse Core', orbs: 13, orbSpeed: 4.2, spawnRate: 1.9 },
  { id: 4, name: 'Drift Horizon', orbs: 16, orbSpeed: 4.7, spawnRate: 2.05 },
  { id: 5, name: 'Aether Edge', orbs: 19, orbSpeed: 5.1, spawnRate: 2.2 },
];
