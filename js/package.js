class Package extends Sprite {
    constructor(x, y) {
        super()
        this.x = x
        this.y = y
        this.width = 28
        this.height = 28
        this.collected = false
    }

    draw(ctx) {
        if (this.collected) return

        ctx.fillStyle = "#f0a500"
        ctx.fillRect(this.x, this.y, this.width, this.height)

        ctx.strokeStyle = "#b27300"
        ctx.lineWidth = 2
        ctx.strokeRect(this.x, this.y, this.width, this.height)

        ctx.beginPath()
        ctx.moveTo(this.x + (this.width / 2), this.y)
        ctx.lineTo(this.x + (this.width / 2), this.y + this.height)
        ctx.moveTo(this.x, this.y + (this.height / 2))
        ctx.lineTo(this.x + this.width, this.y + (this.height / 2))
        ctx.stroke()
        ctx.lineWidth = 1
    }
}
