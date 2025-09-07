export class UIScene extends Phaser.Scene {
  private hearts: Phaser.GameObjects.Image[] = []
  private restartButton!: Phaser.GameObjects.Text
  private gameOverText?: Phaser.GameObjects.Text
  private winText?: Phaser.GameObjects.Text
  private playAgainButton?: Phaser.GameObjects.Text
  private gameScene?: Phaser.Scene
  private timerBg?: Phaser.GameObjects.Graphics
  private timerFill?: Phaser.GameObjects.Graphics
  private timerWidth = 250
  private timerHeight = 18
  private stars: Phaser.GameObjects.Image[] = []
  private enemyDownButton!: Phaser.GameObjects.Text
  private enemyUpButton!: Phaser.GameObjects.Text
  private enemyCountText!: Phaser.GameObjects.Text

  constructor() {
    super({ key: 'UIScene' })
  }

  create(): void {
    this.gameScene = this.scene.get('Game')
    
    this.createHearts()
    this.createTimerBar()
    this.createStars()
    this.createButtons()
    this.setupEventListeners()
    this.ensureAudioUnlocked()
  }

  private createHearts(): void {
    const startX = 50
    const startY = 50
    const spacing = 40

    for (let i = 0; i < 3; i++) {
      const heart = this.add.image(startX + (i * spacing), startY, 'ui-heart')
      heart.setScale(1)
      heart.setScrollFactor(0)
      heart.setDepth(1000)
      this.hearts.push(heart)
    }
  }

  private createButtons(): void {
    const camera = this.cameras.main
    
    // Restart button
    this.restartButton = this.add.text(camera.width - 120, 50, 'Restart', {
      fontSize: '24px',
      color: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 15, y: 10 }
    })
    this.restartButton.setInteractive({ useHandCursor: true })
    this.restartButton.setScrollFactor(0)
    this.restartButton.setDepth(1000)
    this.restartButton.on('pointerdown', () => {
      this.restartGame()
    })
    // Enemy count controls (replace mute)
    this.enemyDownButton = this.add.text(camera.width - 220, 120, ' - ', {
      fontSize: '24px',
      color: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 10, y: 5 }
    })
    this.enemyDownButton.setInteractive({ useHandCursor: true })
    this.enemyDownButton.setScrollFactor(0)
    this.enemyDownButton.setDepth(1000)
    this.enemyDownButton.on('pointerdown', () => {
      this.gameScene?.events.emit('adjustEnemyCount', -1)
      this.playUIClickSound()
    })

    this.enemyUpButton = this.add.text(camera.width - 60, 120, ' + ', {
      fontSize: '24px',
      color: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 10, y: 5 }
    })
    this.enemyUpButton.setInteractive({ useHandCursor: true })
    this.enemyUpButton.setScrollFactor(0)
    this.enemyUpButton.setDepth(1000)
    this.enemyUpButton.on('pointerdown', () => {
      this.gameScene?.events.emit('adjustEnemyCount', 1)
      this.playUIClickSound()
    })

    this.enemyCountText = this.add.text(camera.width - 160, 120, '0', {
      fontSize: '20px',
      color: '#ffffff',
      backgroundColor: '#000000',
      padding: { x: 8, y: 6 }
    })
    this.enemyCountText.setScrollFactor(0)
    this.enemyCountText.setDepth(1000)

    this.layoutEnemyControls()
  }

  private setupEventListeners(): void {
    if (!this.gameScene) return

    this.gameScene.events.on('playerDamaged', (health: number) => {
      this.updateHearts(health)
      this.playDamageSound()
    })

    this.gameScene.events.on('playerHealed', (health: number) => {
      this.updateHearts(health)
    })

    this.gameScene.events.on('playerDied', () => {
      this.showGameOver()
      this.playLoseSound()
    })

    this.gameScene.events.on('playerWon', () => {
      this.showWin()
      this.playWinSound()
    })

    this.gameScene.events.on('gameRestarted', () => {
      this.hideEndScreens()
      this.updateHearts(3)
      this.updateTimerBar(1)
      this.updateStars(0)
    })

    this.gameScene.events.on('timerUpdated', (progress: number) => {
      this.updateTimerBar(progress)
    })

    this.gameScene.events.on('starUpdated', (count: number) => {
      this.updateStars(count)
    })

    this.gameScene.events.on('pokemonCaught', () => {
      this.playCatchSound()
    })

    this.gameScene.events.on('enemyCountUpdated', (count: number) => {
      this.updateEnemyCount(count)
    })
  }

  private updateHearts(health: number): void {
    for (let i = 0; i < this.hearts.length; i++) {
      if (i < health) {
        this.hearts[i].setTint(0xffffff) // Full heart
        this.hearts[i].setAlpha(1)
      } else {
        this.hearts[i].setTint(0x666666) // Empty heart
        this.hearts[i].setAlpha(0.5)
      }
    }
  }

  private showGameOver(): void {
    this.hideEndScreens()
    const camera = this.cameras.main
    const centerX = camera.width / 2
    const centerY = camera.height / 2

    this.gameOverText = this.add.text(centerX, centerY - 50, 'GAME OVER', {
      fontSize: '48px',
      color: '#ff0000',
      fontStyle: 'bold'
    })
    this.gameOverText.setOrigin(0.5)
    this.gameOverText.setScrollFactor(0)
    this.gameOverText.setDepth(2000)

    this.playAgainButton = this.add.text(centerX, centerY + 50, 'Play Again', {
      fontSize: '32px',
      color: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 20, y: 15 }
    })
    this.playAgainButton.setOrigin(0.5)
    this.playAgainButton.setInteractive({ useHandCursor: true })
    this.playAgainButton.setScrollFactor(0)
    this.playAgainButton.setDepth(2000)
    this.playAgainButton.on('pointerdown', () => {
      this.playAgainButton?.disableInteractive()
      this.restartGame()
    })
  }

  private showWin(): void {
    this.hideEndScreens()
    const camera = this.cameras.main
    const centerX = camera.width / 2
    const centerY = camera.height / 2

    this.winText = this.add.text(centerX, centerY - 50, 'YOU WIN!', {
      fontSize: '48px',
      color: '#00ff00',
      fontStyle: 'bold'
    })
    this.winText.setOrigin(0.5)
    this.winText.setScrollFactor(0)
    this.winText.setDepth(2000)

    this.playAgainButton = this.add.text(centerX, centerY + 50, 'Play Again', {
      fontSize: '32px',
      color: '#ffffff',
      backgroundColor: '#333333',
      padding: { x: 20, y: 15 }
    })
    this.playAgainButton.setOrigin(0.5)
    this.playAgainButton.setInteractive({ useHandCursor: true })
    this.playAgainButton.setScrollFactor(0)
    this.playAgainButton.setDepth(2000)
    this.playAgainButton.on('pointerdown', () => {
      this.playAgainButton?.disableInteractive()
      this.restartGame()
    })
  }

  private hideEndScreens(): void {
    this.gameOverText?.destroy()
    this.winText?.destroy()
    this.playAgainButton?.destroy()
    
    this.gameOverText = undefined
    this.winText = undefined
    this.playAgainButton = undefined
  }

  private restartGame(): void {
    this.hideEndScreens()
    this.gameScene?.events.emit('restart')
  }

  private toggleMute(): void {}

  private createTimerBar(): void {
    const camera = this.cameras.main
    const x = (camera.width - this.timerWidth) / 2
    const y = 20

    this.timerBg = this.add.graphics()
    this.timerBg.setScrollFactor(0)
    this.timerBg.setDepth(1000)
    this.timerBg.fillStyle(0x000000, 0.5)
    this.timerBg.fillRoundedRect(x - 4, y - 4, this.timerWidth + 8, this.timerHeight + 8, 6)

    this.timerFill = this.add.graphics()
    this.timerFill.setScrollFactor(0)
    this.timerFill.setDepth(1001)

    this.updateTimerBar(1)
  }

  private updateTimerBar(progress: number): void {
    if (!this.timerFill) return
    const camera = this.cameras.main
    const x = (camera.width - this.timerWidth) / 2
    const y = 20

    this.timerFill.clear()

    // Background bar (dark red)
    this.timerFill.fillStyle(0x441111, 0.8)
    this.timerFill.fillRoundedRect(x, y, this.timerWidth, this.timerHeight, 4)

    // Foreground fill (lava orange), width proportional to progress
    const fillWidth = Math.floor(this.timerWidth * Phaser.Math.Clamp(progress, 0, 1))
    this.timerFill.fillStyle(0xff6600, 1)
    this.timerFill.fillRoundedRect(x, y, fillWidth, this.timerHeight, 4)

    // Hot core line for extra flair
    this.timerFill.fillStyle(0xffaa00, 0.9)
    this.timerFill.fillRect(x + 4, y + Math.floor(this.timerHeight / 2) - 2, Math.max(0, fillWidth - 8), 4)
  }

  private createStars(): void {
    const startX = 50
    const startY = 90
    const spacing = 30

    for (let i = 0; i < 8; i++) {
      const star = this.add.image(startX + (i * spacing), startY, 'ui-star')
      star.setScrollFactor(0)
      star.setDepth(1000)
      this.stars.push(star)
    }
    this.updateStars(0)
  }

  private updateStars(count: number): void {
    for (let i = 0; i < this.stars.length; i++) {
      if (i < count) {
        this.stars[i].setTint(0xffffff)
        this.stars[i].setAlpha(1)
      } else {
        this.stars[i].setTint(0x666666)
        this.stars[i].setAlpha(0.5)
      }
    }
  }

  // --- Sound helpers ---
  private ensureAudioUnlocked(): void {
    if (!this.sound.locked) return
    this.input.once('pointerdown', () => {
      try { this.sound.context.resume() } catch (e) {}
    })
  }

  private playTone(frequency: number, durationMs: number, type: OscillatorType = 'sine', volume = 0.06): void {
    const ctx = this.sound.context as AudioContext
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + durationMs / 1000 + 0.05)
  }

  private playDamageSound(): void {
    // Low short buzz
    this.playTone(160, 120, 'square', 0.08)
  }

  private playCatchSound(): void {
    // Quick rising chirp
    const ctx = this.sound.context as AudioContext
    const start = ctx.currentTime
    const steps = [880, 1170, 1480]
    steps.forEach((f, i) => this.playTone(f, 70, 'triangle', 0.06))
  }

  private playWinSound(): void {
    // Simple ascending triad
    const seq = [523, 659, 784]
    seq.forEach((f, i) => setTimeout(() => this.playTone(f, 180, 'sine', 0.07), i * 160))
  }

  private playLoseSound(): void {
    // Descending tones
    const seq = [392, 330, 262]
    seq.forEach((f, i) => setTimeout(() => this.playTone(f, 180, 'sawtooth', 0.06), i * 170))
  }

  private playUIClickSound(): void {
    this.playTone(700, 60, 'square', 0.05)
  }

  private updateEnemyCount(count: number): void {
    this.enemyCountText?.setText(String(count))
    this.layoutEnemyControls()
  }

  private layoutEnemyControls(): void {
    if (!this.enemyDownButton || !this.enemyUpButton || !this.enemyCountText) return
    const camera = this.cameras.main
    const y = 120
    const paddingRight = 20
    const spacing = 8

    // Measure widths
    const upW = this.enemyUpButton.displayWidth
    const countW = this.enemyCountText.displayWidth
    const downW = this.enemyDownButton.displayWidth

    // Place '+' at the far right
    const upX = camera.width - paddingRight - upW
    const countX = upX - spacing - countW
    const downX = countX - spacing - downW

    this.enemyUpButton.setPosition(upX, y)
    this.enemyCountText.setPosition(countX, y)
    this.enemyDownButton.setPosition(downX, y)
  }
}
