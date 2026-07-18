export interface EntityState {
  x: number
  y: number
  velocityX: number
  velocityY: number
  isAlive: boolean
}

export enum SceneKeys {
  Boot = 'Boot',
  Preload = 'Preload',
  Menu = 'Menu',
  Game = 'Game',
}

export enum AssetPaths {
  Images = 'assets/images/',
  Audio = 'assets/audio/',
}
