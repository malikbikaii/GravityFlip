const CAMERA_LERP = 0.12

class Camera {
    constructor(width, height, worldWidth, worldHeight) {
        this.x = 0
        this.y = 0
        this.width = width
        this.height = height
        this.worldWidth = worldWidth
        this.worldHeight = worldHeight
    }

    update(player) {
        const targetX = player.x + (player.width / 2) - (this.width / 2)
        const targetY = player.y + (player.height / 2) - (this.height / 2)

        this.x += (targetX - this.x) * CAMERA_LERP
        this.y += (targetY - this.y) * CAMERA_LERP

        const maxX = Math.max(0, this.worldWidth - this.width)
        const maxY = Math.max(0, this.worldHeight - this.height)

        this.x = Math.max(0, Math.min(maxX, this.x))
        this.y = Math.max(0, Math.min(maxY, this.y))
    }
}
