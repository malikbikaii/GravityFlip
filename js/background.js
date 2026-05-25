class Background extends Sprite {
    constructor(width, height, tileSize = 40) {
        super()
        this.width = width
        this.height = height
        this.tileSize = tileSize
    }

    draw(ctx) {
        ctx.fillStyle = "#0d1b2a"
        ctx.fillRect(0, 0, this.width, this.height)

        ctx.strokeStyle = "#112236"

        for (let x = 0; x <= this.width; x += this.tileSize) {
            ctx.beginPath()
            ctx.moveTo(x, 0)
            ctx.lineTo(x, this.height)
            ctx.stroke()
        }

        for (let y = 0; y <= this.height; y += this.tileSize) {
            ctx.beginPath()
            ctx.moveTo(0, y)
            ctx.lineTo(this.width, y)
            ctx.stroke()
        }
    }
}
