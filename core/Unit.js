import {Position} from "./Position.js";

export class Unit {
    constructor(position) {
        this.position = new Position(position)
        this.points = 0
    }
}