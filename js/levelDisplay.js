class LevelDisplay extends Sprite {
    constructor(level = 1) {
        super()
        this.level = level
    }

    draw(ctx) {
        const x = 1280 - 260 + 20
        const y = 290

        ctx.fillStyle = "#ffffff"
        ctx.fillRect(x, y - 14, 3, 14)

        ctx.fillStyle = "#ff6600"
        ctx.beginPath()
        ctx.moveTo(x + 3, y - 14)
        ctx.lineTo(x + 12, y - 10)
        ctx.lineTo(x + 3, y - 6)
        ctx.closePath()
        ctx.fill()

        ctx.fillStyle = "#ffffff"
        ctx.font = "18px Arial"
        ctx.fillText("Level: " + this.level, x + 20, y - 2)
    }
}
