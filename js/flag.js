class Flag extends Sprite {
    constructor(x, y) {
        super()
        this.x = x
        this.y = y
        this.width = 40
        this.height = 40
    }

    draw(ctx) {
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(this.x + 8, this.y, 5, this.height)

        ctx.fillStyle = "#ff6600"
        ctx.beginPath()
        ctx.moveTo(this.x + 13, this.y + 2)
        ctx.lineTo(this.x + 34, this.y + 11)
        ctx.lineTo(this.x + 13, this.y + 20)
        ctx.closePath()
        ctx.fill()
    }
}
