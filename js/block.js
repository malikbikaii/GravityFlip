class Block extends Sprite {
    constructor(x, y, size = 40) {
        super()
        this.x = x
        this.y = y
        this.width = size
        this.height = size
    }

    draw(ctx) {
        ctx.fillStyle = "#1a3a5c"
        ctx.fillRect(this.x, this.y, this.width, this.height)
        ctx.strokeStyle = "#1e4570"
        ctx.strokeRect(this.x, this.y, this.width, this.height)
    }
}
