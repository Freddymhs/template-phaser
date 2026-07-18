import Phaser from 'phaser'
import { SceneKeys } from '../data/types.js'

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.Preload })
  }

  preload(): void {
    // TODO: load assets here
    // this.load.image('player', 'assets/images/player.png')
  }

  create(): void {
    this.scene.start(SceneKeys.Menu)
  }
}
