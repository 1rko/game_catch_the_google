import {Unit} from "./Unit.js";
import {v1} from "uuid";

export class Player extends Unit {
    constructor(position, id) {
        super(position)
        this.id = id ?? v1()
    }
}