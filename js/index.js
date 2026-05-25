class World {
    constructor() {
        this.player = new Player()
        this.grid = new Grid()
        this.camera = new Camera(1280 - 260, 720, this.grid.worldWidth, this.grid.worldHeight)
        this.battery = new Battery((state) => this.setState(state))
        this.state = 'playing'
    }

    setState(state) {
        if (this.state === state) return
        this.state = state
        if (state === 'dead') this.player.deadSound.play()
        if (state === 'won') this.player.winSound.play()
    }

    reset() {
        this.player.reset()
        this.battery.reset()
        this.grid = new Grid()
        this.camera = new Camera(1280 - 260, 720, this.grid.worldWidth, this.grid.worldHeight)
        this.state = 'playing'
    }
}

class GravityCourierSession extends Sprite {
    constructor(game, world) {
        super()
        this.game = game
        this.world = world
        this.gravityStrength = 800
        this.maxSpeed = 500
        this.background = new Background(world.grid.worldWidth, world.grid.worldHeight)
        this.packageDisplay = new PackageDisplay(world)
        this.batteryDisplay = new BatteryDisplay(world)
        this.gravityDisplay = new GravityDisplay(world)
        this.levelDisplay = new LevelDisplay(1)
        this.lowBatteryMessage = new LowBatteryMessage()
        this.lastTime = 0
    }

    applyGravity(player, dt) {
        switch (player.gravityDirection) {
            case "down":
                player.vy += this.gravityStrength * dt
                break
            case "up":
                player.vy -= this.gravityStrength * dt
                break
            case "left":
                player.vx -= this.gravityStrength * dt
                break
            case "right":
                player.vx += this.gravityStrength * dt
                break
            default:
                break
        }
    }

    usesVerticalGravity(player) {
        return player.gravityDirection === "down" || player.gravityDirection === "up"
    }

    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value))
    }

    clampVelocity(player) {
        if (this.usesVerticalGravity(player)) {
            player.vy = this.clamp(player.vy, -this.maxSpeed, this.maxSpeed)
            return
        }
        player.vx = this.clamp(player.vx, -this.maxSpeed, this.maxSpeed)
    }

    getSolids() {
        return [...this.world.grid.blocks, ...this.world.grid.platforms]
    }

    overlap(a, b) {
        return a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y
    }

    resolveSolidAxis(axis) {
        const player = this.world.player

        for (const solid of this.getSolids()) {
            if (!this.overlap(player, solid)) continue

            const overlapLeft = (player.x + player.width) - solid.x
            const overlapRight = (solid.x + solid.width) - player.x
            const overlapTop = (player.y + player.height) - solid.y
            const overlapBottom = (solid.y + solid.height) - player.y

            const minX = Math.min(overlapLeft, overlapRight)
            const minY = Math.min(overlapTop, overlapBottom)

            if (axis === "x" && minX <= minY) {
                if (overlapLeft < overlapRight) player.x = solid.x - player.width
                else player.x = solid.x + solid.width
                player.vx = 0

                if (player.gravityDirection === "left" || player.gravityDirection === "right") {
                    player.isGrounded = true
                }
            }

            if (axis === "y" && minY < minX) {
                if (overlapTop < overlapBottom) {
                    player.y = solid.y - player.height
                    if (player.gravityDirection === "down") player.isGrounded = true
                } else {
                    player.y = solid.y + solid.height
                    if (player.gravityDirection === "up") player.isGrounded = true
                }
                player.vy = 0
            }
        }
    }

    checkSpikes() {
        for (const spike of this.world.grid.spikes) {
            if (this.overlap(this.world.player, spike)) {
                this.world.setState("dead")
                return
            }
        }
    }

    checkPackages() {
        for (const pkg of this.world.grid.packages) {
            if (pkg.collected) continue
            if (!this.overlap(this.world.player, pkg)) continue
            pkg.collected = true
            this.world.player.packagesHeld += 1
            this.world.player.collectSound.play()
        }
    }

    checkCheckpoints() {
        const player = this.world.player

        for (const checkpoint of this.world.grid.checkpoints) {
            if (checkpoint.delivered) continue
            if (!this.overlap(player, checkpoint)) continue

            const expected = player.packagesDelivered + 1
            if (checkpoint.index !== expected) continue
            if (player.packagesHeld <= 0) continue

            checkpoint.delivered = true
            player.packagesHeld -= 1
            player.packagesDelivered += 1
            player.collectSound.play()
        }
    }

    checkFlag() {
        if (this.world.player.packagesDelivered < 3) return
        if (this.overlap(this.world.player, this.world.grid.flag)) this.world.setState("won")
    }

    updatePhysics(dt) {
        const player = this.world.player
        player.isGrounded = false
        this.applyGravity(player, dt)
        this.clampVelocity(player)
        player.x += player.vx * dt
        this.resolveSolidAxis("x")
        player.y += player.vy * dt
        this.resolveSolidAxis("y")
        this.checkSpikes()
        this.checkPackages()
        this.checkCheckpoints()
        this.checkFlag()
    }

    restart() {
        this.lastTime = 0
        this.world.reset()
        this.background = new Background(this.world.grid.worldWidth, this.world.grid.worldHeight)
    }

    update(sprites, keys, mouse) {
        let now = performance.now()
        if (!this.lastTime) this.lastTime = now
        let dt = (now - this.lastTime) / 1000
        if (dt > 0.05) dt = 0.05
        this.lastTime = now

        if (keys['r'] || keys['R']) {
            this.restart()
        }

        this.world.player.update(sprites, keys, mouse)
        this.updatePhysics(dt)
        this.world.battery.update(dt)
        this.world.camera.update(this.world.player)

        switch (this.world.state) {
            case 'won':
                this.game.changeLevel(1)
                break
            case 'dead':
                this.game.changeLevel(2)
                break
            default:
                break
        }
    }

    drawHUDPanel(ctx) {
        const panelX = 1280 - 260

        ctx.fillStyle = '#0a1628'
        ctx.fillRect(panelX, 0, 260, 720)

        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 31px Arial'
        ctx.fillText('GRAVITY FLIP', panelX + 20, 45)

        ctx.fillStyle = '#2ecfb0'
        ctx.font = '16px Arial'
        ctx.fillText('- COURIER SERVICE -', panelX + 20, 70)

        ctx.strokeStyle = '#1e3352'
        ctx.beginPath()
        ctx.moveTo(panelX + 20, 90)
        ctx.lineTo(1280 - 20, 90)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(panelX + 20, 450)
        ctx.lineTo(1280 - 20, 450)
        ctx.stroke()

        ctx.fillStyle = '#2ecfb0'
        ctx.font = '17px Arial'
        ctx.fillText('CONTROLS', panelX + 20, 485)

        this.drawKey(ctx, 'W', panelX + 20, 505)
        this.drawKey(ctx, 'A', panelX + 20, 532)
        this.drawKey(ctx, 'S', panelX + 47, 532)
        this.drawKey(ctx, 'D', panelX + 74, 532)

        ctx.fillStyle = '#ffffff'
        ctx.font = '16px Arial'
        ctx.fillText(': Move', panelX + 104, 551)

        this.drawKey(ctx, 'G', panelX + 20, 570)
        ctx.fillText(': Flip Gravity', panelX + 52, 589)

        this.drawKey(ctx, 'R', panelX + 20, 608)
        ctx.fillText(': Restart', panelX + 52, 627)
    }

    drawKey(ctx, key, x, y) {
        ctx.fillStyle = '#14243a'
        ctx.beginPath()
        ctx.roundRect(x, y, 24, 24, 4)
        ctx.fill()
        ctx.strokeStyle = '#2f4568'
        ctx.stroke()

        ctx.fillStyle = '#ffffff'
        ctx.font = '14px Arial'
        ctx.fillText(key, x + 8, y + 17)
    }

    draw(ctx) {
        ctx.fillStyle = '#0e1220'
        ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height)

        ctx.save()
        ctx.translate(-this.world.camera.x, -this.world.camera.y)
        this.background.draw(ctx)
        this.world.grid.draw(ctx)
        this.world.player.draw(ctx)
        ctx.restore()

        this.drawHUDPanel(ctx)
        this.packageDisplay.draw(ctx)
        this.batteryDisplay.draw(ctx)
        this.levelDisplay.draw(ctx)
        this.gravityDisplay.draw(ctx)

        if (this.world.battery.isLow()) {
            this.lowBatteryMessage.draw(ctx)
        }
    }
}

class WinScreen extends Sprite {
    constructor(game, world) {
        super()
        this.game = game
        this.world = world
        this.message = new WinMessage()
    }

    update(sprites, keys) {
        if (keys['r'] || keys['R']) {
            this.world.reset()
            this.game.changeLevel(0)
        }
    }

    draw(ctx) {
        this.message.draw(ctx)
    }
}

class LoseScreen extends Sprite {
    constructor(game, world) {
        super()
        this.game = game
        this.world = world
        this.message = new LoseMessage()
        this.elapsedMs = 0
        this.lastTime = 0
    }

    update() {
        const now = performance.now()
        if (!this.lastTime) this.lastTime = now
        this.elapsedMs += now - this.lastTime
        this.lastTime = now

        if (this.elapsedMs >= 1500) {
            this.world.reset()
            this.game.changeLevel(0)
        }
    }

    draw(ctx) {
        this.message.draw(ctx)
    }
}

class PlayLevel extends Level {
    constructor(game, world) {
        super(game)
        this.world = world
    }

    initialize() {
        this.game.addSprite(new GravityCourierSession(this.game, this.world))
    }
}

class WinLevel extends Level {
    constructor(game, world) {
        super(game)
        this.world = world
    }

    initialize() {
        this.game.addSprite(new WinScreen(this.game, this.world))
    }
}

class LoseLevel extends Level {
    constructor(game, world) {
        super(game)
        this.world = world
    }

    initialize() {
        this.game.addSprite(new LoseScreen(this.game, this.world))
    }
}

const game = new Game()
const world = new World()

game.addLevel(new PlayLevel(game, world))
game.addLevel(new WinLevel(game, world))
game.addLevel(new LoseLevel(game, world))
game.loop()
