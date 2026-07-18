import Phaser from 'phaser'

const PLAYER_SPEED = 200

export class Player {
  private sprite: Phaser.GameObjects.Sprite
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys

  constructor(scene: Phaser.Scene, x: number, y: number) {
    // Generate player texture via canvas
    const key = 'player'
    if (!scene.textures.exists(key)) {
      const canvas = scene.textures.createCanvas(key, 32, 32)!
      const ctx = canvas.getContext()!
      ctx.fillStyle = '#00ff88'
      ctx.beginPath()
      ctx.arc(16, 16, 14, 0, Math.PI * 2)
      ctx.fill()
      canvas.refresh()
    }

    this.sprite = scene.add.sprite(x, y, key)
    scene.physics.world.enable(this.sprite)
    this.cursors = scene.input.keyboard!.createCursorKeys()
  }

  update(): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body
    body.setVelocity(0)

    if (this.cursors.left.isDown) {
      body.setVelocityX(-PLAYER_SPEED)
    } else if (this.cursors.right.isDown) {
      body.setVelocityX(PLAYER_SPEED)
    }

    if (this.cursors.up.isDown) {
      body.setVelocityY(-PLAYER_SPEED)
    } else if (this.cursors.down.isDown) {
      body.setVelocityY(PLAYER_SPEED)
    }
  }
}
