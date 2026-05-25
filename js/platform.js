class Platform extends Sprite {
    constructor(x, y, width = 40, height = 20) {
        super()
        this.x = x
        this.y = y
        this.width = width
        this.height = height
    }

    draw(ctx) {
        ctx.fillStyle = "#2ecfb0"
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}
