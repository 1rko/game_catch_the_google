import {GameStatuses} from "../core/game-statuses.js";
import {Settings} from "../core/Settings.js";

export class GameProxi {
    #observers = []
    #wsCannel = null
    #stateCashe = null

    constructor(numberUtility) {
        this.#wsCannel = new WebSocket('ws://localhost:8080')
        this.#wsCannel.addEventListener('message', (e) => {
            const recievedData = JSON.parse(e.data)
            this.#stateCashe = recievedData
            this.#notify()
            console.log(recievedData)
        })

        //this.#numberUtility = numberUtility;
    }

    subscribe(observerFuncton) {
        this.#observers.push(observerFuncton)
    }

    #notify() {
        this.#observers.forEach(observer => observer())
    }

    start() {
        const action = {type: 'START'};
        this.#wsCannel.send(JSON.stringify(action))
    }

    stop() {
        const action = {type: 'STOP'};
        this.#wsCannel.send(JSON.stringify(action))
    }

    movePlayer({playerNumber, direction}) {
        const action = {type: 'MOVE', payload: {playerNumber, direction} };
        this.#wsCannel.send(JSON.stringify(action))
    }

    resume() {
        const action = {type: 'RESUME'};
        this.#wsCannel.send(JSON.stringify(action))
    }

    get inishialized() {
        return this.#stateCashe !== null
    }

    get status() {
        return this.#stateCashe.status
    }

    set status(newStatus) {
        //this.#stateCash.status = newStatus
    }

    get googlePosition() {
        return this.#stateCashe.google.googlePosition
    }

    get settings() {
        return this.#stateCashe.settings
    }

    set settings(newSettings) {
        //this.#stateCashe.settings = newSettings
    }

    get google() {
        return this.#stateCashe.google
    }

    get player1() {
        return this.#stateCashe.player1
    }

    get player2() {
        return this.#stateCashe.player2
    }
}

