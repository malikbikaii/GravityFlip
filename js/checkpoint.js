class Checkpoint extends Sprite {
    constructor(x, y, index) {
        super()
        this.x = x
        this.y = y
        this.width = 40
        this.height = 40
        this.index = index
        this.delivered = false
    }

    draw(ctx) {
        ctx.fillStyle = "#4e5864"
        ctx.fillRect(this.x + 17, this.y + 14, 6, 26)

        ctx.fillStyle = this.delivered ? "#8a8f95" : "#f5c518"
        ctx.fillRect(this.x + 8, this.y + 2, 24, 20)

        ctx.strokeStyle = "#ffffff"
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(this.x + 12, this.y + 12)
        ctx.lineTo(this.x + 17, this.y + 16)
        ctx.lineTo(this.x + 28, this.y + 8)
        ctx.stroke()
        ctx.lineWidth = 1
    }
}
