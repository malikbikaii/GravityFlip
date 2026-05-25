class Grid extends Sprite {
    constructor() {
        super()
        this.tileSize = 40
        this.worldCols = 52
        this.worldRows = 18
        this.worldWidth = this.worldCols * this.tileSize
        this.worldHeight = this.worldRows * this.tileSize

        this.blocks = []
        this.platforms = []
        this.spikes = []
        this.packages = []
        this.checkpoints = []
        this.flag = null
        this.createLevel()
    }

    createLevel() {
        const t = this.tileSize
        const maxR = this.worldRows - 1
        const maxC = this.worldCols - 1

        const addBlock = (c, r) => {
            this.blocks.push(new Block(c * t, r * t))
        }

        for (let c = 0; c < this.worldCols; c++) {
            addBlock(c, 0)
            addBlock(c, maxR)
        }

        for (let r = 1; r < maxR; r++) {
            addBlock(0, r)
            addBlock(maxC, r)
        }

        for (let c = 1; c < 11; c++) addBlock(c, 15)
        for (let c = 14; c < 24; c++) addBlock(c, 15)
        for (let c = 28; c < 41; c++) addBlock(c, 15)

        for (let c = 41; c < maxC; c++) {
            addBlock(c, 15)
        }

        for (let c = 11; c < 14; c++) {
            this.spikes.push(new Spike(c * t, 14 * t, 'up'))
        }
        for (let c = 24; c < 27; c++) {
            this.spikes.push(new Spike(c * t, 14 * t, 'up'))
        }
        for (let c = 33; c < 37; c++) {
            this.spikes.push(new Spike(c * t, 14 * t, 'up'))
        }

        for (let c = 9; c < 22; c++) {
            this.platforms.push(new Platform(c * t, 4 * t, t, t / 2))
        }

        for (let r = 5; r < 14; r++) {
            addBlock(22, r)
            if (r !== 9 && r !== 10) {
                addBlock(23, r)
            }
        }

        for (let c = 24; c < 31; c++) {
            this.platforms.push(new Platform(c * t, 9 * t, t, t / 2))
        }

        this.platforms.push(new Platform(31 * t, 12 * t, t, t / 2))
        this.platforms.push(new Platform(32 * t, 10 * t, t, t / 2))
        this.platforms.push(new Platform(33 * t, 8 * t, t, t / 2))

        this.packages.push(new Package(4 * t + 6, 14 * t - 28))
        this.packages.push(new Package(17 * t + 6, 3 * t + 6))
        this.packages.push(new Package(30 * t + 6, 14 * t - 28))

        this.checkpoints.push(new Checkpoint(18 * t, 3 * t, 1))
        this.checkpoints.push(new Checkpoint(29 * t, 14 * t, 2))
        this.checkpoints.push(new Checkpoint(37 * t, 14 * t, 3))

        this.spikes.push(new Spike(20 * t, 5 * t, 'down'))
        this.spikes.push(new Spike(21 * t, 5 * t, 'down'))
        this.spikes.push(new Spike(24 * t, 10 * t, 'left'))
        this.spikes.push(new Spike(24 * t, 11 * t, 'left'))
        this.spikes.push(new Spike(24 * t, 12 * t, 'left'))

        this.flag = new Flag(46 * t, 13 * t)
    }

    draw(ctx) {
        this.blocks.forEach((block) => block.draw(ctx))
        this.platforms.forEach((platform) => platform.draw(ctx))
        this.spikes.forEach((spike) => spike.draw(ctx))
        this.packages.forEach((pkg) => pkg.draw(ctx))
        this.checkpoints.forEach((checkpoint) => checkpoint.draw(ctx))
        this.flag.draw(ctx)
    }
}
