import {NumberUtility} from "./numberUtility.js";
import {Position} from "./Position.js";
import {Google} from "./Google.js";
import {Player} from "./Player.js";
import {Settings} from "./Settings.js";
import {GameStatuses} from "./game-statuses.js";

const directions = {
    UP: 'UP',
    DOWN: 'DOWN',
    LEFT: 'LEFT',
    RIGHT: 'RIGHT',
}

export class Game {
    #status
    #settings
    #numberUtility
    #google
    #player1
    #player2
    #intervalId

    constructor() {
        this.#status = GameStatuses.SETTINGS
        this.#settings = new Settings({
            gridSettings: {
                columnsCount: 5,
                rowsCount: 5
            },
            googleSettings: {
                googleJumpInterval: 1000,
                googleWinPoints: 5
            }
        })
        this.#numberUtility = new NumberUtility();
        this.winner = null
    }

    start() {
        if (this.#status !== GameStatuses.SETTINGS) {
            throw new Error('Game must be Settings before Start')
        }
        this.#status = GameStatuses.IN_PROGRESS

        this.createUnits()
        this.#intervalId = setInterval(() => {
            this.makeGoogleJump()
        }, this.#settings.googleSettings.googleJumpInterval)
    }

    getRandomPosition(coordinates) {
        let newX
        let newY
        do {
            newX = this.#numberUtility.getRandomIntegerValue(0, this.#settings.gridSettings.columnsCount);
            newY = this.#numberUtility.getRandomIntegerValue(0, this.#settings.gridSettings.rowsCount);
        } while (coordinates.some(el => el?.x === newX && el?.y === newY))
        return new Position({x: newX, y: newY})
    }

    createUnits() {
        this.#player1 = new Player(this.getRandomPosition([]))
        this.#player2 = new Player(this.getRandomPosition([this.#player1.position]))
        this.#google = new Google(this.getRandomPosition([this.#player1.position, this.#player2.position]))
    }

    makeGoogleJump() {
        this.#google.position = this.getRandomPosition([this.#google.position, this.#player1.position, this.#player2.position])
        this.#google.points = this.#google.points + 1
        if (this.#google.points >= this.#settings.googleSettings.googleWinPoints) {
            this.stop()
        }
    }

    move({playerNumber, direction}) {
        let anotherPlayerNumber = (playerNumber === 1) ? 2 : 1 // номер игрока-оппонента

        let newPosition = new Position({
            x: this['player' + playerNumber].position.x,
            y: this['player' + playerNumber].position.y
        })

        switch (direction) {
            case directions.UP: {
                newPosition.y--
                break;
            }
            case directions.DOWN: {
                newPosition.y++
                break;
            }
            case directions.LEFT: {
                newPosition.x--
                break;
            }
            case directions.RIGHT: {
                newPosition.x++
                break;
            }
        }
        if (
            newPosition.equals(this['player' + anotherPlayerNumber].position)
            || (newPosition.x < 0)
            || (newPosition.x >= this.settings.gridSettings.columnsCount)
            || (newPosition.y < 0)
            || (newPosition.y >= this.settings.gridSettings.rowsCount)
        ) {
            return
        }

        this['player' + playerNumber].position = newPosition

        if (this['player' + playerNumber].position.equals(this.#google.position)) {
            this['player' + playerNumber].points++
        }

        if (this['player' + playerNumber].points >= this.#settings.googleSettings.googleWinPoints) {
            this.winner = 'player' + playerNumber
            this.stop()
        }
    }

    stop() {
        this.#status = GameStatuses.WIN
        clearInterval(this.#intervalId);
    }

    resume(){
        this.#status = GameStatuses.SETTINGS
        this.#google.points = 0
        this.#player1.points = 0
        this.#player2.points = 0
    }

    get status() {
        return this.#status;
    }

    set status(newStatus) {
        return this.#status = newStatus;
    }

    get googlePosition() {
        return this.#google.position;
    }

    get settings() {
        return this.#settings;
    }

    set settings(newSettings) {
        return this.#settings = newSettings;
    }

    get google() {
        return this.#google;
    }

    get player1() {
        return this.#player1;
    }

    get player2() {
        return this.#player2;
    }
}

