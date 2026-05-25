class LowBatteryMessage extends Sprite {
    constructor() {
        super()
    }

    draw(ctx) {
        const hudX = 1280 - 260
        const blink = Math.floor(Date.now() / 250) % 2 === 0
        if (!blink) return

        ctx.fillStyle = "#ff7a18"
        ctx.font = "bold 24px Arial"
        ctx.fillText("LOW BATTERY!", hudX + 20, 420)
    }
}
