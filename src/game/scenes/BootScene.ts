import Phaser from 'phaser'
import { SceneKeys } from '../data/types.js'

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.Boot })
  }

  create(): void {
    this.scene.start(SceneKeys.Preload)
  }
}
