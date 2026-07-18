import Phaser from 'phaser'
import { ScaleConfig } from './ScaleConfig.js'
import { BootScene } from '../scenes/BootScene.js'
import { PreloadScene } from '../scenes/PreloadScene.js'
import { MenuScene } from '../scenes/MenuScene.js'
import { GameScene } from '../scenes/GameScene.js'

export const GameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  backgroundColor: '#000000',
  scale: ScaleConfig,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 300 },
      debug: false,
    },
  },
  scene: [BootScene, PreloadScene, MenuScene, GameScene],
}
