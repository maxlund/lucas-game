export class Preload extends Phaser.Scene {
  constructor() {
    super({ key: 'Preload' })
  }

  preload(): void {
    // Generate placeholder textures at runtime
    this.generateTextures()
    // Load external Pokémon sprites
    this.load.image('pk-bulbasaur', 'pokemon/bulbasaur.png')
    this.load.image('pk-charmander', 'pokemon/charmander.png')
    this.load.image('pk-charizard', 'pokemon/charizard.png')
    this.load.image('pk-psyduck', 'pokemon/psyduck.png')
    this.load.image('pk-alakazam', 'pokemon/alakazam.png')
    this.load.image('pk-pikachu', 'pokemon/pikachu.png')
    this.load.image('pk-zapdos', 'pokemon/zapdos.png')
    this.load.image('pk-moltres', 'pokemon/moltres.png')
    // Load Ash player sprite and lava monster
    this.load.image('player-ash', 'pokemon/ash.png')
    this.load.image('monster-lava', 'pokemon/dialga.png')
  }

  private generateTextures(): void {
    // Player texture (adventurer character)
    const playerGraphics = this.add.graphics()
    // Head (flesh tone)
    playerGraphics.fillStyle(0xffdbac)
    playerGraphics.fillCircle(12, 6, 4)
    // Body (blue tunic)
    playerGraphics.fillStyle(0x4a90e2)
    playerGraphics.fillRect(8, 10, 8, 8)
    // Arms
    playerGraphics.fillStyle(0xffdbac)
    playerGraphics.fillRect(6, 12, 2, 5)
    playerGraphics.fillRect(16, 12, 2, 5)
    // Legs (brown pants)
    playerGraphics.fillStyle(0x8b4513)
    playerGraphics.fillRect(9, 18, 2, 5)
    playerGraphics.fillRect(13, 18, 2, 5)
    // Eyes
    playerGraphics.fillStyle(0x000000)
    playerGraphics.fillRect(10, 5, 1, 1)
    playerGraphics.fillRect(13, 5, 1, 1)
    // Hair (brown)
    playerGraphics.fillStyle(0x654321)
    playerGraphics.fillRect(9, 2, 6, 3)
    playerGraphics.generateTexture('player', 24, 24)
    playerGraphics.destroy()

    // Monster texture (scary creature)
    const monsterGraphics = this.add.graphics()
    // Main body (dark red)
    monsterGraphics.fillStyle(0x8b0000)
    monsterGraphics.fillCircle(10, 12, 8)
    // Spikes on top
    monsterGraphics.fillStyle(0x660000)
    monsterGraphics.fillTriangle(6, 4, 8, 8, 10, 4)
    monsterGraphics.fillTriangle(10, 4, 12, 8, 14, 4)
    // Eyes (glowing red)
    monsterGraphics.fillStyle(0xff0000)
    monsterGraphics.fillCircle(7, 10, 2)
    monsterGraphics.fillCircle(13, 10, 2)
    // Eye pupils (black)
    monsterGraphics.fillStyle(0x000000)
    monsterGraphics.fillCircle(7, 10, 1)
    monsterGraphics.fillCircle(13, 10, 1)
    // Mouth (jagged)
    monsterGraphics.fillStyle(0x000000)
    monsterGraphics.fillTriangle(8, 14, 10, 16, 12, 14)
    // Claws/spikes on sides
    monsterGraphics.fillStyle(0x440000)
    monsterGraphics.fillTriangle(2, 10, 6, 12, 4, 14)
    monsterGraphics.fillTriangle(18, 10, 14, 12, 16, 14)
    monsterGraphics.generateTexture('monster', 20, 20)
    monsterGraphics.destroy()

    // Simple Pokemon-like texture (yellow mouse with ears and red cheeks)
    const pika = this.add.graphics()
    // Body
    pika.fillStyle(0xffeb3b)
    pika.fillCircle(10, 12, 8)
    // Ears
    pika.fillStyle(0xffeb3b)
    pika.fillTriangle(6, 2, 8, 8, 10, 2)
    pika.fillTriangle(10, 2, 12, 8, 14, 2)
    // Ear tips (black)
    pika.fillStyle(0x000000)
    pika.fillTriangle(6, 2, 8, 5, 9, 2)
    pika.fillTriangle(11, 2, 12, 5, 14, 2)
    // Eyes
    pika.fillStyle(0x000000)
    pika.fillCircle(7, 11, 1)
    pika.fillCircle(13, 11, 1)
    // Cheeks
    pika.fillStyle(0xff1744)
    pika.fillCircle(6, 14, 1.5)
    pika.fillCircle(14, 14, 1.5)
    // Nose/mouth
    pika.fillStyle(0x000000)
    pika.fillRect(9, 13, 2, 1)
    pika.generateTexture('pokemon-pika', 20, 20)
    pika.destroy()

    // Squirtle-like texture (blue turtle)
    const squirtle = this.add.graphics()
    squirtle.fillStyle(0x4fc3f7) // body
    squirtle.fillCircle(10, 12, 8)
    squirtle.fillStyle(0x6d4c41) // shell
    squirtle.fillCircle(10, 14, 5)
    squirtle.fillStyle(0xffeb3b) // shell pattern
    squirtle.fillRect(8, 12, 4, 4)
    squirtle.fillStyle(0x000000) // eyes
    squirtle.fillCircle(8, 11, 1)
    squirtle.fillCircle(12, 11, 1)
    squirtle.generateTexture('pokemon-squirtle', 20, 20)
    squirtle.destroy()

    // Bulbasaur-like texture (green dino with bulb)
    const bulba = this.add.graphics()
    bulba.fillStyle(0x81c784) // body
    bulba.fillCircle(10, 13, 7)
    bulba.fillStyle(0x66bb6a) // bulb
    bulba.fillCircle(10, 8, 5)
    bulba.fillStyle(0x000000)
    bulba.fillCircle(8, 12, 1)
    bulba.fillCircle(12, 12, 1)
    bulba.generateTexture('pokemon-bulba', 20, 20)
    bulba.destroy()

    // Charmander-like texture (orange lizard with flame tail)
    const char = this.add.graphics()
    char.fillStyle(0xffa726) // body
    char.fillCircle(10, 12, 8)
    char.fillStyle(0xff7043) // belly
    char.fillCircle(10, 14, 5)
    char.fillStyle(0xffd54f) // tail flame
    char.fillCircle(16, 8, 3)
    char.fillStyle(0x000000) // eyes
    char.fillCircle(8, 11, 1)
    char.fillCircle(12, 11, 1)
    char.generateTexture('pokemon-char', 20, 20)
    char.destroy()

    // Gengar-like texture (purple ghost)
    const gengar = this.add.graphics()
    gengar.fillStyle(0x7e57c2) // body
    gengar.fillCircle(10, 12, 8)
    gengar.fillStyle(0x9575cd) // ears/spikes
    gengar.fillTriangle(6, 4, 8, 8, 10, 4)
    gengar.fillTriangle(10, 4, 12, 8, 14, 4)
    gengar.fillStyle(0xffffff) // eyes white
    gengar.fillRect(7, 10, 3, 2)
    gengar.fillRect(11, 10, 3, 2)
    gengar.fillStyle(0xff0000) // red pupils
    gengar.fillRect(8, 10, 1, 1)
    gengar.fillRect(12, 10, 1, 1)
    gengar.generateTexture('pokemon-gengar', 20, 20)
    gengar.destroy()

    // UI Star texture
    const starG = this.add.graphics()
    starG.fillStyle(0xffd700)
    starG.beginPath()
    starG.moveTo(10, 2)
    starG.lineTo(12, 8)
    starG.lineTo(18, 8)
    starG.lineTo(13, 12)
    starG.lineTo(15, 18)
    starG.lineTo(10, 14)
    starG.lineTo(5, 18)
    starG.lineTo(7, 12)
    starG.lineTo(2, 8)
    starG.lineTo(8, 8)
    starG.closePath()
    starG.fillPath()
    starG.generateTexture('ui-star', 20, 20)
    starG.destroy()

    // Heart texture (proper heart shape)
    const heartGraphics = this.add.graphics()
    // Clear background first
    heartGraphics.clear()
    
    // Main heart shape (bright red) - using a more heart-like approach
    heartGraphics.fillStyle(0xff1744)
    // Left top curve of heart
    heartGraphics.fillCircle(5, 6, 3)
    // Right top curve of heart  
    heartGraphics.fillCircle(11, 6, 3)
    // Bottom triangle part of heart
    heartGraphics.fillTriangle(2, 8, 14, 8, 8, 14)
    
    // Heart highlight/shine (brighter red)
    heartGraphics.fillStyle(0xff4081)
    heartGraphics.fillCircle(4, 5, 1.5)
    heartGraphics.fillCircle(10, 5, 1.5)
    heartGraphics.fillTriangle(3, 7, 13, 7, 8, 12)
    
    // White sparkle for visibility
    heartGraphics.fillStyle(0xffffff)
    heartGraphics.fillCircle(4, 4, 1)
    heartGraphics.fillCircle(12, 4, 1)
    
    // Dark outline for better visibility against background
    heartGraphics.lineStyle(1, 0x990000)
    heartGraphics.strokeCircle(5, 6, 3)
    heartGraphics.strokeCircle(11, 6, 3)
    heartGraphics.strokeTriangle(2, 8, 14, 8, 8, 14)
    
    heartGraphics.generateTexture('heart', 16, 16)
    heartGraphics.destroy()

    // Wall texture (cave stone with detail)
    const wallGraphics = this.add.graphics()
    // Base stone color
    wallGraphics.fillStyle(0x2c3e50)
    wallGraphics.fillRect(0, 0, 32, 32)
    // Stone texture details
    wallGraphics.fillStyle(0x34495e)
    wallGraphics.fillRect(2, 2, 6, 8)
    wallGraphics.fillRect(12, 4, 8, 6)
    wallGraphics.fillRect(24, 8, 6, 10)
    wallGraphics.fillRect(4, 16, 10, 6)
    wallGraphics.fillRect(18, 20, 8, 8)
    // Darker cracks
    wallGraphics.fillStyle(0x1a252f)
    wallGraphics.fillRect(8, 0, 1, 32)
    wallGraphics.fillRect(20, 0, 1, 32)
    wallGraphics.fillRect(0, 12, 32, 1)
    wallGraphics.fillRect(0, 24, 32, 1)
    wallGraphics.generateTexture('wall', 32, 32)
    wallGraphics.destroy()

    // Fire Wall texture (obviously dangerous wall that damages)
    const fireWallGraphics = this.add.graphics()
    // Base very dark stone (almost black)
    fireWallGraphics.fillStyle(0x0d0d0d)
    fireWallGraphics.fillRect(0, 0, 32, 32)
    
    // Large prominent fire veins (much more visible)
    fireWallGraphics.fillStyle(0xff3300)
    fireWallGraphics.fillRect(0, 0, 32, 6)  // Top fire strip
    fireWallGraphics.fillRect(0, 26, 32, 6) // Bottom fire strip
    fireWallGraphics.fillRect(0, 0, 6, 32)  // Left fire strip
    fireWallGraphics.fillRect(26, 0, 6, 32) // Right fire strip
    
    // Inner fire cross pattern
    fireWallGraphics.fillRect(13, 0, 6, 32) // Vertical center strip
    fireWallGraphics.fillRect(0, 13, 32, 6)  // Horizontal center strip
    
    // Brighter orange highlights
    fireWallGraphics.fillStyle(0xff6600)
    fireWallGraphics.fillRect(2, 2, 28, 3)   // Top bright strip
    fireWallGraphics.fillRect(2, 27, 28, 3)  // Bottom bright strip
    fireWallGraphics.fillRect(2, 2, 3, 28)   // Left bright strip
    fireWallGraphics.fillRect(27, 2, 3, 28)  // Right bright strip
    fireWallGraphics.fillRect(14, 2, 4, 28)  // Center vertical bright
    fireWallGraphics.fillRect(2, 14, 28, 4)  // Center horizontal bright
    
    // Very bright hot core spots
    fireWallGraphics.fillStyle(0xffaa00)
    fireWallGraphics.fillRect(14, 14, 4, 4)  // Center hot spot
    fireWallGraphics.fillRect(3, 3, 2, 2)    // Corner hot spots
    fireWallGraphics.fillRect(27, 3, 2, 2)
    fireWallGraphics.fillRect(3, 27, 2, 2)
    fireWallGraphics.fillRect(27, 27, 2, 2)
    
    // White-hot center core
    fireWallGraphics.fillStyle(0xffffff)
    fireWallGraphics.fillRect(15, 15, 2, 2)
    
    fireWallGraphics.generateTexture('fire-wall', 32, 32)
    fireWallGraphics.destroy()

    // Ground texture (simple muted cave floor)
    const groundGraphics = this.add.graphics()
    // Base dark cave floor color (muted reddish-brown)
    groundGraphics.fillStyle(0x4a3228)
    groundGraphics.fillRect(0, 0, 32, 32)
    // Subtle texture variation (very minimal)
    groundGraphics.fillStyle(0x3d2a1f)
    groundGraphics.fillRect(8, 8, 2, 2)
    groundGraphics.fillRect(20, 12, 2, 2)
    groundGraphics.fillRect(12, 24, 2, 2)
    groundGraphics.fillRect(24, 4, 2, 2)
    // Few small dark spots for texture
    groundGraphics.fillStyle(0x2d1f17)
    groundGraphics.fillRect(4, 16, 1, 1)
    groundGraphics.fillRect(28, 20, 1, 1)
    groundGraphics.fillRect(16, 8, 1, 1)
    groundGraphics.generateTexture('ground', 32, 32)
    groundGraphics.destroy()

    // Lava texture (animated-looking molten rock)
    const lavaGraphics = this.add.graphics()
    // Base lava color
    lavaGraphics.fillStyle(0xff4500)
    lavaGraphics.fillRect(0, 0, 32, 32)
    // Hot spots (brighter orange)
    lavaGraphics.fillStyle(0xff6600)
    lavaGraphics.fillCircle(8, 8, 4)
    lavaGraphics.fillCircle(24, 12, 5)
    lavaGraphics.fillCircle(12, 24, 3)
    lavaGraphics.fillCircle(26, 26, 2)
    // Very hot spots (yellow-white)
    lavaGraphics.fillStyle(0xffaa00)
    lavaGraphics.fillCircle(8, 8, 2)
    lavaGraphics.fillCircle(24, 12, 2)
    lavaGraphics.fillCircle(12, 24, 1)
    // Bubbling effect
    lavaGraphics.fillStyle(0xff8800)
    lavaGraphics.fillCircle(4, 16, 1)
    lavaGraphics.fillCircle(16, 4, 1)
    lavaGraphics.fillCircle(28, 8, 1)
    lavaGraphics.generateTexture('lava', 32, 32)
    lavaGraphics.destroy()

    // Exit texture (magical portal)
    const exitGraphics = this.add.graphics()
    // Base golden color
    exitGraphics.fillStyle(0xffd700)
    exitGraphics.fillRect(0, 0, 32, 32)
    // Inner glow
    exitGraphics.fillStyle(0xffff00)
    exitGraphics.fillRect(4, 4, 24, 24)
    exitGraphics.fillRect(8, 8, 16, 16)
    // Bright center
    exitGraphics.fillStyle(0xffffff)
    exitGraphics.fillRect(12, 12, 8, 8)
    // Sparkle effects around edges
    exitGraphics.fillStyle(0xffffaa)
    exitGraphics.fillRect(2, 2, 2, 2)
    exitGraphics.fillRect(28, 2, 2, 2)
    exitGraphics.fillRect(2, 28, 2, 2)
    exitGraphics.fillRect(28, 28, 2, 2)
    exitGraphics.fillRect(14, 0, 2, 2)
    exitGraphics.fillRect(0, 14, 2, 2)
    exitGraphics.fillRect(30, 14, 2, 2)
    exitGraphics.fillRect(14, 30, 2, 2)
    exitGraphics.generateTexture('exit', 32, 32)
    exitGraphics.destroy()

    // UI Heart texture (larger, detailed)
    const uiHeartGraphics = this.add.graphics()
    // Main heart shape
    uiHeartGraphics.fillStyle(0xff0000)
    uiHeartGraphics.beginPath()
    uiHeartGraphics.arc(11, 12, 7, 0, Math.PI, true)
    uiHeartGraphics.arc(21, 12, 7, 0, Math.PI, true)
    uiHeartGraphics.lineTo(16, 26)
    uiHeartGraphics.closePath()
    uiHeartGraphics.fillPath()
    // Heart highlight
    uiHeartGraphics.fillStyle(0xff4444)
    uiHeartGraphics.beginPath()
    uiHeartGraphics.arc(11, 12, 5, 0, Math.PI, true)
    uiHeartGraphics.arc(21, 12, 5, 0, Math.PI, true)
    uiHeartGraphics.lineTo(16, 22)
    uiHeartGraphics.closePath()
    uiHeartGraphics.fillPath()
    // Sparkle
    uiHeartGraphics.fillStyle(0xffffff)
    uiHeartGraphics.fillRect(9, 9, 2, 2)
    uiHeartGraphics.fillRect(19, 8, 2, 2)
    // Border for definition
    uiHeartGraphics.lineStyle(1, 0x990000)
    uiHeartGraphics.beginPath()
    uiHeartGraphics.arc(11, 12, 7, 0, Math.PI, true)
    uiHeartGraphics.arc(21, 12, 7, 0, Math.PI, true)
    uiHeartGraphics.lineTo(16, 26)
    uiHeartGraphics.closePath()
    uiHeartGraphics.strokePath()
    uiHeartGraphics.generateTexture('ui-heart', 32, 32)
    uiHeartGraphics.destroy()

    // Particle texture for effects
    const particleGraphics = this.add.graphics()
    particleGraphics.fillStyle(0xffffff)
    particleGraphics.fillCircle(2, 2, 2)
    particleGraphics.generateTexture('particle', 4, 4)
    particleGraphics.destroy()
  }

  create(): void {
    this.scene.start('Game')
  }
}
