class Battery extends Sprite {
    constructor(onEmpty) {
        super()
        this.value = 100
        this.drainRate = 3
        this.onEmpty = onEmpty
    }

    update(dt) {
        this.value -= this.drainRate * dt

        if (this.value <= 0) {
            this.value = 0
            this.onEmpty("dead")
        }
    }

    isLow() {
        return this.value <= 25
    }

    reset() {
        this.value = 100
    }
}
