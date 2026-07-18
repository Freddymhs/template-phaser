import Phaser from 'phaser'

export class AudioManager {
  private _sfxVolume: number

  constructor(_scene: Phaser.Scene, initialVolume = 1.0) {
    this._sfxVolume = initialVolume
  }

  playSfx(_key: string): void {
    // TODO: implement once assets are loaded
    // this.scene.sound.play(key, { volume: this._sfxVolume })
  }

  setSfxVolume(volume: number): void {
    this._sfxVolume = Math.max(0, Math.min(1, volume))
  }

  getSfxVolume(): number {
    return this._sfxVolume
  }
}
