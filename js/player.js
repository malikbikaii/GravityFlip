class Player extends Sprite {
    constructor() {
        super()
        var heroSpritesheet = new Image()
        heroSpritesheet.src = 'images/hero.png'
        this.spritesheet = heroSpritesheet
        this.collectSound = new Audio('audio/collect.mp3')
        this.deadSound = new Audio('audio/lose.mp3')
        this.playSound = new Audio('audio/start.mp3')
        this.winSound = new Audio('audio/win.mp3')
        this.playSound.volume = 0.3
        this.collectSound.volume = 0.5
        this.deadSound.volume = 0.5
        this.winSound.volume = 0.5
        this.soundStarted = false
        this.spawnX = 120
        this.spawnY = 560
        this.x = this.spawnX
        this.y = this.spawnY
        this.width = 32
        this.height = 40
        this.vx = 0
        this.vy = 0
        this.speed = 180
        this.gravityDirection = 'down'
        this.isGrounded = false
        this.packagesHeld = 0
        this.packagesDelivered = 0
        this.prevG = false
        this.numberOfFrames = 6
        this.frameIndex = 0
        this.counter = 0
    }

    update(sprites, keys, mouse) {
        if (!this.soundStarted && Object.values(keys).some((pressed) => pressed)) {
            this.playSound.play()
            this.soundStarted = true
        }

        const gNow = !!(keys['g'] || keys['G'])
        if (gNow && !this.prevG) {
            this.flipGravity()
            this.collectSound.play()
        }
        this.prevG = gNow

        const moveLeft = keys['a'] || keys['ArrowLeft']
        const moveRight = keys['d'] || keys['ArrowRight']
        const moveUp = keys['w'] || keys['ArrowUp']
        const moveDown = keys['s'] || keys['ArrowDown']

        if (this.gravityDirection === 'down' || this.gravityDirection === 'up') {
            this.vx = 0
            if (moveLeft) this.vx = -this.speed
            if (moveRight) this.vx = this.speed
        } else {
            this.vy = 0
                if (moveUp) this.vy = -this.speed
                if (moveDown) this.vy = this.speed
        }

        const isMoving = this.vx !== 0 || this.vy !== 0
        if (isMoving) {
            this.counter++
            if (this.counter >= 5) {
                this.counter = 0
                this.frameIndex++
                if (this.frameIndex >= this.numberOfFrames) {
                    this.frameIndex = 0
                }
            }
        } else {
            this.frameIndex = 0
            this.counter = 0
        }
    }

    flipGravity() {
        switch (this.gravityDirection) {
            case 'down':
                this.gravityDirection = 'up'
                this.vy = 0
                break
            case 'up':
                this.gravityDirection = 'left'
                this.vx = 0
                break
            case 'left':
                this.gravityDirection = 'right'
                this.vx = 0
                break
            default:
                this.gravityDirection = 'down'
                this.vy = 0
                break
        }
    }

    reset() {
        this.x = this.spawnX
        this.y = this.spawnY
        this.vx = 0
        this.vy = 0
        this.gravityDirection = 'down'
        this.isGrounded = false
        this.packagesHeld = 0
        this.packagesDelivered = 0
        this.prevG = false
        this.frameIndex = 0
        this.counter = 0
    }

    draw(ctx) {
        const centerX = this.x + (this.width / 2)
        const centerY = this.y + (this.height / 2)

        let rotation = 0
        switch (this.gravityDirection) {
            case 'up':
                rotation = Math.PI
                break
            case 'left':
                rotation = Math.PI / 2
                break
            case 'right':
                rotation = -Math.PI / 2
                break
            default:
                rotation = 0
                break
        }

        ctx.save()
        ctx.translate(centerX, centerY)
        ctx.rotate(rotation)
        ctx.drawImage(
            this.spritesheet,
            (this.frameIndex * (this.width * this.numberOfFrames)) / this.numberOfFrames,
            0,
            this.width,
            this.height,
            -(this.width / 2),
            -(this.height / 2),
            this.width,
            this.height
        )
        ctx.restore()
    }
}
