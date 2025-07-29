export class Position {
    constructor({x, y}) {
        this.x = x
        this.y = y
    }

    equals(otherPosition) {
        return otherPosition.x === this.x && otherPosition.y === this.y
    }
}

// сделать метод equals внутрь передаем другой объект и equals должен вернуть true если позиции равны или false если не равны