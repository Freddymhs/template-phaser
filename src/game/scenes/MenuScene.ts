import Phaser from 'phaser'
import { SceneKeys } from '../data/types.js'

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.Menu })
  }

  create(): void {
    this.add
      .text(512, 300, 'TEMPLATE PHASER', {
        fontSize: '48px',
        color: '#ffffff',
      })
      .setOrigin(0.5)

    this.add
      .text(512, 380, 'Click to start', {
        fontSize: '24px',
        color: '#aaaaaa',
      })
      .setOrigin(0.5)

    this.input.once('pointerdown', () => {
      this.scene.start(SceneKeys.Game)
    })
  }
}
