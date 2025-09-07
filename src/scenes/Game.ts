import { Player } from '../objects/Player'
import { Monster } from '../objects/Monster'
import { Heart } from '../objects/Heart'
import { Pokemon } from '../objects/Pokemon'
import { InputSystem } from '../systems/Input'
import { SaveSystem } from '../systems/Save'
import type { TileType } from '../types/global'

export class Game extends Phaser.Scene {
  private player!: Player
  private monsters: Monster[] = []
  private hearts: Heart[] = []
  private pokemons: Pokemon[] = []
  private inputSystem!: InputSystem
  private tilemap!: Phaser.Tilemaps.Tilemap
  private groundLayer!: Phaser.Tilemaps.TilemapLayer
  private fireWallSprites: Phaser.GameObjects.Image[] = []
  private exitTile?: Phaser.GameObjects.Image
  private environmentalDamageTimer = 0
  private environmentalDamageInterval = 750 // ms
  private gameStartTime = 0
  private gameEnded = false
  private lavaParticles?: Phaser.GameObjects.Particles.ParticleEmitter
  private survivalDurationMs = 45000 // Survive for 45 seconds to win
  private starCount = 0
  private desiredEnemyCount = 0

  private readonly TILE_SIZE = 32
  private readonly TILES: TileType = {
    GROUND: 0,
    WALL: 1,
    LAVA: 2,
    FIRE_WALL: 3,
    EXIT: 4
  }

  // Compact level layout (40x30)
  private readonly levelData: number[][] = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,3,3,3,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,3,3,3,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,3,3,3,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,2,2,2,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
  ]

  constructor() {
    super({ key: 'Game' })
  }

  create(): void {
    this.gameStartTime = this.time.now
    this.gameEnded = false
    
    this.createTilemap()
    this.createPlayer()
    this.createMonsters()
    this.createPokemons()
    this.createHearts()
    this.createParticles()
    this.setupPhysics()
    this.setupInput()
    this.setupEventListeners()
    
    // Start UI scene
    this.scene.launch('UIScene')
    // Initialize timer UI at full
    this.events.emit('timerUpdated', 1)
    // Initialize stars UI to zero
    this.events.emit('starUpdated', 0)
    // Report initial enemy count
    this.desiredEnemyCount = this.monsters.length
    this.events.emit('enemyCountUpdated', this.monsters.length)
  }

  private createTilemap(): void {
    // Create tilemap from data
    this.tilemap = this.make.tilemap({
      data: this.levelData,
      tileWidth: this.TILE_SIZE,
      tileHeight: this.TILE_SIZE
    })

    // Add tilesets
    const groundTileset = this.tilemap.addTilesetImage('ground')

    // Create layer with basic tilesets  
    // Render only ground in the tile layer; draw other tiles as sprites for correct visuals
    this.groundLayer = this.tilemap.createLayer(0, [groundTileset!], 0, 0)!
    this.groundLayer.setDepth(-1)

    // Create fire wall sprites and set tile properties
    this.groundLayer.forEachTile((tile) => {
      if (!tile || tile.index === -1) return

      const tileType = this.levelData[tile.y][tile.x]
      
      if (tileType === this.TILES.WALL) {
        // Regular walls - set collision and draw wall sprite
        tile.setCollision(true, true, true, true)
        const wallSprite = this.add.image(tile.x * this.TILE_SIZE + 16, tile.y * this.TILE_SIZE + 16, 'wall')
        wallSprite.setDepth(0)
      } else if (tileType === this.TILES.LAVA) {
        // Draw lava tile sprite (no collision)
        const lavaSprite = this.add.image(tile.x * this.TILE_SIZE + 16, tile.y * this.TILE_SIZE + 16, 'lava')
        lavaSprite.setDepth(0)
      } else if (tileType === this.TILES.FIRE_WALL) {
        // Create fire wall sprite over the tile with physics body
        const fireWallSprite = this.add.image(tile.x * this.TILE_SIZE + 16, tile.y * this.TILE_SIZE + 16, 'fire-wall')
        fireWallSprite.setDepth(0)
        
        // Enable physics for overlap detection
        this.physics.add.existing(fireWallSprite, true) // true = static body
        
        this.fireWallSprites.push(fireWallSprite)
        tile.setCollision(true, true, true, true)
      } else if (tileType === this.TILES.EXIT) {
        // Create exit sprite
        this.exitTile = this.add.image(tile.x * this.TILE_SIZE + 16, tile.y * this.TILE_SIZE + 16, 'exit')
        this.exitTile.setDepth(1)
      }
    })

    // Set collision for walls (including fire walls)
    this.groundLayer.setCollisionByProperty({ collides: true })
    
    // Set world bounds
    this.physics.world.setBounds(0, 0, this.levelData[0].length * this.TILE_SIZE, this.levelData.length * this.TILE_SIZE)
  }

  private createPlayer(): void {
    // Find player start position (near top-left)
    const startX = 3 * this.TILE_SIZE + 16
    const startY = 3 * this.TILE_SIZE + 16
    
    this.player = new Player(this, startX, startY)
    
    // Camera follows player
    this.cameras.main.startFollow(this.player)
    this.cameras.main.setBounds(0, 0, this.levelData[0].length * this.TILE_SIZE, this.levelData.length * this.TILE_SIZE)
  }

  private createMonsters(): void {
    const monsterConfigs = [
      // Chaser monsters
      { x: 8 * this.TILE_SIZE, y: 8 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 220 },
      { x: 15 * this.TILE_SIZE, y: 15 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 180 },
      // Close chaser near player to start pressure immediately
      { x: 6 * this.TILE_SIZE, y: 3 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 420 },
      // Additional chasers
      { x: 18 * this.TILE_SIZE, y: 8 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 200 },
      { x: 22 * this.TILE_SIZE, y: 14 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 200 },
      { x: 30 * this.TILE_SIZE, y: 12 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 240 },
      { x: 12 * this.TILE_SIZE, y: 22 * this.TILE_SIZE, type: 'chaser' as const, activationRadius: 220 },
      
      // Patroller monsters
      { x: 25 * this.TILE_SIZE, y: 5 * this.TILE_SIZE, type: 'patroller' as const, waypoints: [
        { x: 25 * this.TILE_SIZE, y: 5 * this.TILE_SIZE },
        { x: 35 * this.TILE_SIZE, y: 5 * this.TILE_SIZE },
        { x: 35 * this.TILE_SIZE, y: 10 * this.TILE_SIZE },
        { x: 25 * this.TILE_SIZE, y: 10 * this.TILE_SIZE }
      ]},
      { x: 10 * this.TILE_SIZE, y: 20 * this.TILE_SIZE, type: 'patroller' as const, waypoints: [
        { x: 10 * this.TILE_SIZE, y: 20 * this.TILE_SIZE },
        { x: 10 * this.TILE_SIZE, y: 25 * this.TILE_SIZE },
        { x: 5 * this.TILE_SIZE, y: 25 * this.TILE_SIZE },
        { x: 5 * this.TILE_SIZE, y: 20 * this.TILE_SIZE }
      ]},
      { x: 18 * this.TILE_SIZE, y: 25 * this.TILE_SIZE, type: 'patroller' as const, waypoints: [
        { x: 18 * this.TILE_SIZE, y: 25 * this.TILE_SIZE },
        { x: 22 * this.TILE_SIZE, y: 25 * this.TILE_SIZE },
        { x: 22 * this.TILE_SIZE, y: 22 * this.TILE_SIZE },
        { x: 18 * this.TILE_SIZE, y: 22 * this.TILE_SIZE }
      ]}
    ]

    this.monsters = monsterConfigs.map(config => {
      const monster = new Monster(this, config)
      monster.setPlayer(this.player)
      // Ensure monsters don't start inside walls/fire walls
      this.ensureEntityNotInsideWall(monster)
      return monster
    })
  }

  private addOneMonster(): void {
    const pos = this.findRandomOpenTile()
    const config = { x: pos.x, y: pos.y, type: 'chaser' as const, activationRadius: 220 }
    const monster = new Monster(this, config)
    monster.setPlayer(this.player)
    this.ensureEntityNotInsideWall(monster)
    this.physics.add.collider(monster, this.groundLayer)
    this.physics.add.overlap(this.player, monster, () => {
      monster.onCollidePlayer(this.player)
    })
    this.monsters.push(monster)
    this.events.emit('enemyCountUpdated', this.monsters.length)
  }

  private removeOneMonster(): void {
    const m = this.monsters.pop()
    if (m) {
      m.destroy()
      this.events.emit('enemyCountUpdated', this.monsters.length)
    }
  }

  private findRandomOpenTile(): { x: number; y: number } {
    for (let i = 0; i < 200; i++) {
      const tx = Phaser.Math.Between(1, this.levelData[0].length - 2)
      const ty = Phaser.Math.Between(1, this.levelData.length - 2)
      const t = this.levelData[ty][tx]
      if (t === this.TILES.GROUND) {
        return { x: tx * this.TILE_SIZE, y: ty * this.TILE_SIZE }
      }
    }
    // Fallback near player
    return { x: this.player.x + 64, y: this.player.y + 64 }
  }

  private createPokemons(): void {
    const pokemonConfigs = [
      { x: 9 * this.TILE_SIZE, y: 5 * this.TILE_SIZE, textureKey: 'pk-bulbasaur' },
      { x: 32 * this.TILE_SIZE, y: 6 * this.TILE_SIZE, textureKey: 'pk-charmander' },
      { x: 28 * this.TILE_SIZE, y: 20 * this.TILE_SIZE, textureKey: 'pk-charizard' },
      { x: 14 * this.TILE_SIZE, y: 24 * this.TILE_SIZE, textureKey: 'pk-psyduck' },
      { x: 6 * this.TILE_SIZE, y: 6 * this.TILE_SIZE, textureKey: 'pk-pikachu' },
      { x: 20 * this.TILE_SIZE, y: 8 * this.TILE_SIZE, textureKey: 'pk-alakazam' },
      { x: 34 * this.TILE_SIZE, y: 16 * this.TILE_SIZE, textureKey: 'pk-zapdos' },
      { x: 12 * this.TILE_SIZE, y: 18 * this.TILE_SIZE, textureKey: 'pk-moltres' }
    ]
    this.pokemons = pokemonConfigs.map(cfg => new Pokemon(this, cfg))
  }

  private createHearts(): void {
    const heartConfigs = [
      { x: 6 * this.TILE_SIZE, y: 6 * this.TILE_SIZE },
      { x: 30 * this.TILE_SIZE, y: 15 * this.TILE_SIZE },
      { x: 20 * this.TILE_SIZE, y: 25 * this.TILE_SIZE }
    ]

    this.hearts = heartConfigs.map(config => new Heart(this, config))
  }

  private createParticles(): void {
    // Lava shimmer particles
    this.lavaParticles = this.add.particles(0, 0, 'particle', {
      speed: { min: 20, max: 40 },
      scale: { start: 0.3, end: 0 },
      tint: [0xff4500, 0xff6600, 0xff8800],
      lifespan: 1000,
      frequency: 200,
      x: { min: 0, max: this.levelData[0].length * this.TILE_SIZE },
      y: { min: 0, max: this.levelData.length * this.TILE_SIZE }
    })
    
    this.lavaParticles.setDepth(-0.5)
  }

  private setupPhysics(): void {
    // Player vs walls collision
    this.physics.add.collider(this.player, this.groundLayer)
    
    // Monsters vs walls collision
    this.monsters.forEach(monster => {
      this.physics.add.collider(monster, this.groundLayer)
    })

    // Player vs fire wall sprites collision (for immediate damage on touch)
    this.fireWallSprites.forEach(fireWall => {
      this.physics.add.overlap(this.player, fireWall, () => {
        // Damage player immediately on touching fire wall
        if (!this.player.isInvulnerable()) {
          this.player.takeDamage(1)
        }
      })
    })

    // Player vs monsters collision
    this.monsters.forEach(monster => {
      this.physics.add.overlap(this.player, monster, () => {
        monster.onCollidePlayer(this.player)
      })
    })

    // Player vs hearts collision
    this.hearts.forEach(heart => {
      this.physics.add.overlap(this.player, heart, () => {
        heart.onCollectByPlayer(this.player)
      })
    })

    // Pokemon collisions and catching
    this.pokemons.forEach(p => {
      this.physics.add.collider(p, this.groundLayer)
      this.physics.add.overlap(this.player, p, () => {
        // Catch immediately on overlap
        this.tryCatchPokemon(p)
      })
    })

    // Player vs exit collision
    if (this.exitTile) {
      this.physics.add.overlap(this.player, this.exitTile, () => {
        this.winGame()
      })
    }
  }

  private setupInput(): void {
    this.inputSystem = new InputSystem(this)
  }

  private setupEventListeners(): void {
    this.events.on('restart', () => {
      this.restartGame()
    })

    this.events.on('playerDied', () => {
      this.gameEnded = true
      const saveData = SaveSystem.load()
      SaveSystem.save({ deaths: saveData.deaths + 1 })
    })

    this.events.on('adjustEnemyCount', (delta: number) => {
      this.desiredEnemyCount = Math.max(0, Math.min(50, this.desiredEnemyCount + delta))
      while (this.monsters.length < this.desiredEnemyCount) this.addOneMonster()
      while (this.monsters.length > this.desiredEnemyCount) this.removeOneMonster()
    })
  }

  update(time: number, delta: number): void {
    if (this.gameEnded || this.player.health <= 0) return

    // Handle player movement
    const movement = this.inputSystem.getMovementVector()
    this.player.move(movement)

    // Update monsters
    this.monsters.forEach(monster => {
      monster.update(time, delta)
    })

    // Update pokemons (wandering)
    this.pokemons.forEach(p => {
      p.update(time, delta)
    })

    // Handle environmental damage (lava and fire walls)
    this.updateEnvironmentalDamage(delta)

    // Update survival timer and check win condition
    this.updateSurvivalTimer(time)
  }

  private tryCatchPokemon(pokemon: Pokemon): void {
    // Catch effect
    const particles = this.add.particles(pokemon.x, pokemon.y, 'particle', {
      speed: { min: 60, max: 120 },
      scale: { start: 0.4, end: 0 },
      tint: [0xffd700, 0xffffff],
      lifespan: 400,
      quantity: 10
    })
    this.time.delayedCall(500, () => particles.destroy())

    pokemon.destroy()
    this.pokemons = this.pokemons.filter(pk => pk !== pokemon)
    this.starCount = Math.min(8, this.starCount + 1)
    this.events.emit('starUpdated', this.starCount)
    this.events.emit('pokemonCaught')
  }

  private updateEnvironmentalDamage(delta: number): void {
    this.environmentalDamageTimer += delta

    if (this.environmentalDamageTimer >= this.environmentalDamageInterval) {
      const playerTileX = Math.floor(this.player.x / this.TILE_SIZE)
      const playerTileY = Math.floor(this.player.y / this.TILE_SIZE)
      
      // Make sure we're within bounds
      if (playerTileY >= 0 && playerTileY < this.levelData.length && 
          playerTileX >= 0 && playerTileX < this.levelData[0].length) {
        
        const tileType = this.levelData[playerTileY][playerTileX]
        
        // Only lava should cause periodic tile damage. Fire walls already handled via overlap above.
        if (tileType === this.TILES.LAVA) {
          this.player.takeDamage(1)
          this.environmentalDamageTimer = 0
        }
      }
    }
  }

  private updateSurvivalTimer(currentTime: number): void {
    const elapsed = currentTime - this.gameStartTime
    const remaining = Math.max(0, this.survivalDurationMs - elapsed)
    const progress = Phaser.Math.Clamp(remaining / this.survivalDurationMs, 0, 1)
    // Update UI bar
    this.events.emit('timerUpdated', progress)

    if (remaining <= 0) {
      this.winGame()
    }
  }

  private winGame(): void {
    if (this.gameEnded) return
    
    this.gameEnded = true
    const gameTime = this.time.now - this.gameStartTime
    const saveData = SaveSystem.load()
    
    if (saveData.bestTime === 0 || gameTime < saveData.bestTime) {
      SaveSystem.save({ bestTime: gameTime })
    }
    
    this.events.emit('playerWon')
  }

  private restartGame(): void {
    this.gameStartTime = this.time.now
    this.gameEnded = false
    this.environmentalDamageTimer = 0
    this.starCount = 0

    // Reset player
    const startX = 3 * this.TILE_SIZE + 16
    const startY = 3 * this.TILE_SIZE + 16
    this.player.reset(startX, startY)

    // Reset monsters
    this.monsters.forEach(monster => {
      monster.reset()
      this.ensureEntityNotInsideWall(monster)
    })
    // Adjust to desired enemy count
    while (this.monsters.length < this.desiredEnemyCount) this.addOneMonster()
    while (this.monsters.length > this.desiredEnemyCount) this.removeOneMonster()

    // Recreate hearts (since they get destroyed when collected)
    this.hearts.forEach(heart => heart.destroy())
    this.createHearts()
    
    // Reset pokemons
    this.pokemons.forEach(p => p.destroy())
    this.createPokemons()
    // Collide pokemons with walls so they wander within paths
    this.pokemons.forEach(p => {
      this.physics.add.collider(p, this.groundLayer)
    })
    this.pokemons.forEach(p => {
      this.physics.add.overlap(this.player, p, () => {
        this.tryCatchPokemon(p)
      })
    })

    // Reset physics for new hearts
    this.hearts.forEach(heart => {
      this.physics.add.overlap(this.player, heart, () => {
        heart.onCollectByPlayer(this.player)
      })
    })

    this.events.emit('gameRestarted')
    // Reset timer UI to full
    this.events.emit('timerUpdated', 1)
    // Reset stars UI
    this.events.emit('starUpdated', 0)
    this.events.emit('enemyCountUpdated', this.monsters.length)
  }

  private ensureEntityNotInsideWall(entity: Phaser.Physics.Arcade.Sprite): void {
    const startTileX = Math.floor(entity.x / this.TILE_SIZE)
    const startTileY = Math.floor(entity.y / this.TILE_SIZE)
    const isBlocked = (tx: number, ty: number) => {
      if (ty < 0 || ty >= this.levelData.length || tx < 0 || tx >= this.levelData[0].length) return true
      const t = this.levelData[ty][tx]
      return t === this.TILES.WALL || t === this.TILES.FIRE_WALL
    }

    if (!isBlocked(startTileX, startTileY)) return

    // Spiral search for nearest free tile within a small radius
    const radiusLimit = 5
    for (let r = 1; r <= radiusLimit; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue // only perimeter of the square ring
          const tx = startTileX + dx
          const ty = startTileY + dy
          if (!isBlocked(tx, ty)) {
            entity.setPosition(tx * this.TILE_SIZE + this.TILE_SIZE / 2, ty * this.TILE_SIZE + this.TILE_SIZE / 2)
            return
          }
        }
      }
    }
  }
}
