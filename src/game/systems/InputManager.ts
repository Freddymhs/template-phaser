import Phaser from 'phaser'

export type InputDirection = 'up' | 'down' | 'left' | 'right'

export interface InputState {
  left: boolean
  right: boolean
  up: boolean
  down: boolean
  action: boolean
}

export class InputManager {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys
  private actionKey: Phaser.Input.Keyboard.Key

  constructor(scene: Phaser.Scene) {
    this.cursors = scene.input.keyboard!.createCursorKeys()
    this.actionKey = scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
  }

  getState(): InputState {
    return {
      left: this.cursors.left.isDown,
      right: this.cursors.right.isDown,
      up: this.cursors.up.isDown,
      down: this.cursors.down.isDown,
      action: Phaser.Input.Keyboard.JustDown(this.actionKey),
    }
  }
}
