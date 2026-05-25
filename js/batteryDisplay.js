class BatteryDisplay extends Sprite {
    constructor(game) {
        super()
        this.game = game
    }

    draw(ctx) {
        const x = 1280 - 260 + 20
        const y = 245
        const width = 260 - 40
        const height = 24

        ctx.fillStyle = "#ffffff"
        ctx.font = "18px Arial"
        ctx.fillText("Battery:", x, y - 10)

        ctx.strokeStyle = "#ffffff"
        ctx.strokeRect(x, y, width, height)

        let fill = "#36d674"
        if (this.game.battery.value <= 50) fill = "#f5c518"
        if (this.game.battery.value <= 25) fill = "#e84040"

        const fillWidth = (this.game.battery.value / 100) * (width - 4)
        ctx.fillStyle = fill
        ctx.fillRect(x + 2, y + 2, fillWidth, height - 4)

        ctx.fillStyle = "#ffffff"
        ctx.font = "16px Arial"
        ctx.fillText(Math.ceil(this.game.battery.value) + "%", x + width - 45, y + 18)
    }
}
