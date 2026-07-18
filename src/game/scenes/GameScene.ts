import Phaser from 'phaser'
import { Player } from '../entities/Player.js'
import { GAME_WIDTH, GAME_HEIGHT } from '../config/constants.js'

export class GameScene extends Phaser.Scene {
  private player!: Player

  constructor() {
    super({ key: 'Game' })
  }

  create(): void {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x1a1a2e)

    this.player = new Player(this, GAME_WIDTH / 2, GAME_HEIGHT / 2)
  }

  update(): void {
    this.player.update()
  }
}
