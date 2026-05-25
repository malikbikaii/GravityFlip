class WinMessage extends Sprite {
    constructor() {
        super()
    }

    draw(ctx) {
        const playWidth = 1280 - 260
        const playHeight = 720
        ctx.fillStyle = "rgba(6, 18, 30, 0.75)"
        ctx.fillRect(0, 0, playWidth, playHeight)

        ctx.textAlign = "center"
        ctx.fillStyle = "#2ecfb0"
        ctx.font = "bold 48px Arial"
        ctx.fillText("DELIVERY COMPLETE!", playWidth / 2, playHeight / 2 - 10)

        ctx.fillStyle = "#ffffff"
        ctx.font = "22px Arial"
        ctx.fillText("Press R to Play Again", playWidth / 2, playHeight / 2 + 36)
        ctx.textAlign = "start"
    }
}
