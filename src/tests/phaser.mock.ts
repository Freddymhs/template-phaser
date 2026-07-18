/// <reference types="vitest" />

// Mock Phaser for unit tests (happy-dom has no canvas context)
vi.mock('phaser', () => ({
  default: {
    AUTO: 'AUTO',
    FIT: 'FIT',
    CENTER_BOTH: 'CENTER_BOTH',
    Scale: {
      FIT: 'FIT',
      CENTER_BOTH: 'CENTER_BOTH',
    },
    Physics: {
      Arcade: {
        Body: class {},
      },
    },
    Types: {
      Input: {
        Keyboard: {
          CursorKeys: {},
          KeyCodes: {
            SPACE: 'SPACE',
          },
        },
      },
      Core: {
        GameConfig: {},
        ScaleConfig: {},
      },
    },
    Game: class {},
    Scene: class {},
    GameObjects: {
      Sprite: class {},
      Graphics: class {},
      Text: class {},
    },
    Input: {
      Keyboard: {
        Key: class {},
      },
    },
  },
}))
