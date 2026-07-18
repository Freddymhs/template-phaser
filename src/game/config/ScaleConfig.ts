import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from './constants.js'

export const ScaleConfig: Phaser.Types.Core.ScaleConfig = {
  mode: Phaser.Scale.FIT,
  autoCenter: Phaser.Scale.CENTER_BOTH,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'game',
}
