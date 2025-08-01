import {Unit} from "./Unit.js";
import {v1} from "https://cdn.jsdelivr.net/npm/uuid@9.0.0/dist/esm-browser/index.js"; //TODO Исправить import

export class Player extends Unit {
    constructor(position, id) {
        super(position)
        this.id = id ?? v1()
    }
}