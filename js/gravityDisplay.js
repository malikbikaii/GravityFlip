class GravityDisplay extends Sprite {
    constructor(game) {
        super()
        this.game = game
    }

    draw(ctx) {
        const x = 1280 - 260 + 20
        const y = 335
        const direction = this.game.player.gravityDirection
        const pretty = direction.charAt(0).toUpperCase() + direction.slice(1)

        ctx.strokeStyle = "#2ecfb0"
        ctx.beginPath()
        ctx.arc(x + 12, y - 10, 8, 0.3, 5.9)
        ctx.stroke()

        ctx.fillStyle = "#2ecfb0"
        ctx.beginPath()
        ctx.moveTo(x + 18, y - 17)
        ctx.lineTo(x + 22, y - 14)
        ctx.lineTo(x + 17, y - 12)
        ctx.closePath()
        ctx.fill()

        ctx.fillStyle = "#ffffff"
        ctx.font = "18px Arial"
        ctx.fillText("Gravity:", x + 28, y - 2)

        const prefixWidth = ctx.measureText("Gravity: ").width
        ctx.fillStyle = "#2ecfb0"
        ctx.fillText(pretty, x + 28 + prefixWidth, y - 2)
    }
}
