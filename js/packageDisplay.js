class PackageDisplay extends Sprite {
    constructor(game) {
        super()
        this.game = game
    }

    draw(ctx) {
        const x = 1280 - 260 + 20
        const y = 200

        ctx.fillStyle = "#f0a500"
        ctx.fillRect(x, y - 14, 14, 14)
        ctx.strokeStyle = "#b27300"
        ctx.strokeRect(x, y - 14, 14, 14)

        ctx.fillStyle = "#ffffff"
        ctx.font = "18px Arial"
        ctx.fillText("Package: " + this.game.player.packagesDelivered + "/" + 3, x + 24, y - 2)
    }
}
