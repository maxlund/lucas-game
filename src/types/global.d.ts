export interface GameData {
  bestTime: number
  deaths: number
}

export interface TileType {
  GROUND: number
  WALL: number
  LAVA: number
  FIRE_WALL: number
  EXIT: number
}

export interface JoystickInput {
  x: number
  y: number
  active: boolean
}

export interface MonsterConfig {
  x: number
  y: number
  type: 'chaser' | 'patroller'
  waypoints?: { x: number; y: number }[]
  activationRadius?: number
  textureKey?: string
}

export interface HeartConfig {
  x: number
  y: number
}

export interface PokemonConfig {
  x: number
  y: number
  textureKey: string
}

export interface LevelConfig {
  tilemap: number[][]
  monsters: MonsterConfig[]
  hearts: HeartConfig[]
  playerStart: { x: number; y: number }
}

declare global {
  interface Window {
    game: Phaser.Game
  }
}
