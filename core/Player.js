import {Unit} from "./Unit.js";
//import {v1} from "uuid";  //TODO Чтобы работало, нужно собрать пакет через Vite или Webpack, чтоб м.б. import из nodemodules

export class Player extends Unit {
    constructor(position, id) {
        super(position)
        this.id = id ?? 'v1()'
    }
}