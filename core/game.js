import {Position} from "./Position.js";
import {Google} from "./Google.js";
import {Player} from "./Player.js";
import {Settings} from "./Settings.js";
import {GameStatuses} from "./game-statuses.js";
import {directions} from "./moveDirections.js";

export class Game {
    #status
    #settings
    #numberUtility
    #google
    #player1
    #player2
    #googleSetIntervalId
    #observers = []
    #isGoogleRunAway = true

    constructor(numberUtility) {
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
        this.#numberUtility = numberUtility;
        this.winner = null
    }

    subscribe(observerFuncton) {
        this.#observers.push(observerFuncton)
    }

    #notify() {
        this.#observers.forEach(observer => observer())
    }

    start() {
        debugger
        if (this.#status !== GameStatuses.SETTINGS) {
            throw new Error('Game must be Settings before Start')
        }
        this.#status = GameStatuses.IN_PROGRESS
        this.#notify()

        this.createUnits()
        this.#runGoogleJumpInterval()
        this.#notify()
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

    makeGoogleJump() {      //google сразу меняет позицию
        if (this.#isGoogleRunAway) {
            this.#google.points++
        }
        this.#checkPoints()
        this.#google.position = this.getRandomPosition([this.#google.position, this.#player1.position, this.#player2.position])
        //this.#google.points = this.#google.points + 1//TODO не работает подсчет баллов, у google считает всегда и позиция не меняется сразу, как его словили
    }

    #runGoogleJumpInterval() {  //планируем следующее изменение позиции google
        this.#googleSetIntervalId = setInterval(() => {
            this.makeGoogleJump();
            this.#notify()
        }, this.#settings.googleSettings.googleJumpInterval);
    }

    #checkPoints(){
        const units = ['player1', 'player2','google']
        units.forEach(unit => {
            if (this[unit].points >= this.#settings.googleSettings.googleWinPoints)
            {
                this.winner = this[unit]
                console.log(this.winner)
                this.stop()
            }
        })

    }

    movePlayer({playerNumber, direction}) {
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

        if (this['player' + playerNumber].position.equals(this.#google.position)) { //если игрок поймал гугла
            this['player' + playerNumber].points++                                  //увеличиваем ему очки
            this.#isGoogleRunAway = false                                           //делаем false, чтоб очки google не считались
            this.makeGoogleJump()                                                   //google меняет позицию
            clearInterval(this.#googleSetIntervalId)                                //очищаем предыдущ интервал
            this.#runGoogleJumpInterval()                                           //планируем следующее изменение позиции google
        }

        this.#checkPoints()

        this.#isGoogleRunAway = true                                                //ставим default значение

        this.#notify()
    }

    stop() {
        this.#status = GameStatuses.WIN
        clearInterval(this.#googleSetIntervalId);
        this.#notify()
    }

    resume() {
        this.#status = GameStatuses.SETTINGS
        this.#google.points = 0
        this.#player1.points = 0
        this.#player2.points = 0
        this.#notify()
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

