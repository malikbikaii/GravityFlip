class Spike extends Sprite {
    constructor(x, y, orientation = "up") {
        super()
        this.x = x
        this.y = y
        this.width = 40
        this.height = 40
        this.orientation = orientation
    }

    draw(ctx) {
        ctx.fillStyle = "#e84040"
        ctx.beginPath()

        switch (this.orientation) {
            case "up":
                ctx.moveTo(this.x, this.y + this.height)
                ctx.lineTo(this.x + (this.width / 2), this.y)
                ctx.lineTo(this.x + this.width, this.y + this.height)
                break
            case "down":
                ctx.moveTo(this.x, this.y)
                ctx.lineTo(this.x + (this.width / 2), this.y + this.height)
                ctx.lineTo(this.x + this.width, this.y)
                break
            case "left":
                ctx.moveTo(this.x + this.width, this.y)
                ctx.lineTo(this.x, this.y + (this.height / 2))
                ctx.lineTo(this.x + this.width, this.y + this.height)
                break
            default:
                ctx.moveTo(this.x, this.y)
                ctx.lineTo(this.x + this.width, this.y + (this.height / 2))
                ctx.lineTo(this.x, this.y + this.height)
                break
        }

        ctx.closePath()
        ctx.fill()
    }
}
