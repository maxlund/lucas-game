import type { GameData } from '../types/global'

export class SaveSystem {
  private static SAVE_KEY = 'lucas-game-save'

  static save(data: Partial<GameData>): void {
    const existing = this.load()
    const updated = { ...existing, ...data }
    localStorage.setItem(this.SAVE_KEY, JSON.stringify(updated))
  }

  static load(): GameData {
    const saved = localStorage.getItem(this.SAVE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.warn('Failed to parse save data:', e)
      }
    }
    return {
      bestTime: 0,
      deaths: 0,
    }
  }

  static clear(): void {
    localStorage.removeItem(this.SAVE_KEY)
  }
}
