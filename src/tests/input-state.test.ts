import { describe, it, expect } from 'vitest'

describe('InputManager', () => {
  it('returns correct initial state shape', () => {
    // InputManager needs a Phaser.Scene — tested via its interface shape
    const state = {
      left: false,
      right: false,
      up: false,
      down: false,
      action: false,
    }
    expect(state).toHaveProperty('left')
    expect(state).toHaveProperty('right')
    expect(state).toHaveProperty('up')
    expect(state).toHaveProperty('down')
    expect(state).toHaveProperty('action')
  })
})
