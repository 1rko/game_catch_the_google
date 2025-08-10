import {GameStatuses} from "../core/game-statuses.js";
import {directions} from "../core/moveDirections.js";

export class View {
    onstart = null
    onplayermove = null

    constructor() {
        document.addEventListener('keyup', (event) => {
            const keyCode = event.code
            switch (keyCode) {
                case 'ArrowUp':
                    this.onplayermove?.({playerNumber: 1, direction: directions.UP})
                    break
                case 'ArrowDown':
                    this.onplayermove?.({playerNumber: 1, direction: directions.DOWN})
                    break
                case 'ArrowLeft':
                    this.onplayermove?.({playerNumber: 1, direction: directions.LEFT})
                    break
                case 'ArrowRight':
                    this.onplayermove?.({playerNumber: 1, direction: directions.RIGHT})
                    break

                case 'KeyW':
                    this.onplayermove?.({playerNumber: 2, direction: directions.UP})
                    break
                case 'KeyS':
                    this.onplayermove?.({playerNumber: 2, direction: directions.DOWN})
                    break
                case 'KeyA':
                    this.onplayermove?.({playerNumber: 2, direction: directions.LEFT})
                    break
                case 'KeyD':
                    this.onplayermove?.({playerNumber: 2, direction: directions.RIGHT})
                    break
            }
        })
    }

    render(dto) {
        const rootElement = document.getElementById('root')
        rootElement.innerHTML = ''
        rootElement.append('Status: ' + dto.status)

        if (dto.status === GameStatuses.SETTINGS) {
            const settingsComponent = new SettingsComponent({onstart: this.onstart})
            const settingsElement = settingsComponent.render(dto)
            rootElement.append(settingsElement)
        } else if (dto.status === GameStatuses.IN_PROGRESS) {
            const gridComponent = new GridComponent(this.onplayermove)
            const gridElement = gridComponent.render(dto)
            rootElement.append(gridElement)
        } else if (dto.status === GameStatuses.WIN) {
            const finishComponent = new FinishComponent({onresume: this.onresume})
            const finishElement = finishComponent.render(dto)
            rootElement.append(finishElement)
        }

        const pointsComponent = new PointsComponent()
        const pointsElement = pointsComponent.render(dto)
        rootElement.append(pointsElement)
    }
}

class SettingsComponent {
    #props

    constructor(props) {
        this.#props = props
    }

    render(dto) {
        const container = document.createElement('div')
        container.classList.add('container')
        const buttonStart = document.createElement('button')
        buttonStart.classList.add('button', 'btn-primary')
        buttonStart.append('Start Game')
        //Обсервер - наблюдатель
        buttonStart.addEventListener('click', () => {
            this.#props?.onstart?.()
        })
        container.append(buttonStart)
        return container
    }
}

class GridComponent {

    render(dto) {
        const container = document.createElement('table')
        for (let y = 0; y < dto.settings.gridSettings.rowsCount; y++) {
            const row = document.createElement('tr')
            for (let x = 0; x < dto.settings.gridSettings.columnsCount; x++) {
                const cell = document.createElement('td')
                cell.classList.add('cell')

                if (dto.google?.position.x === x && dto.google?.position.y === y) {
                    cell.append('🤑')
                } else if (dto.player1?.position.x === x && dto.player1?.position.y === y) {
                    cell.append('🚶‍♂️')
                } else if (dto.player2?.position.x === x && dto.player2?.position.y === y) {
                    cell.append('⚽')
                }

                row.append(cell)
            }
            container.append(row)
        }
        return container
    }
}

class PointsComponent {     //TODO: зарефакторить компонент PointsComponent и FinishComponent

    render(dto) {
        const container = document.createElement('div')
        const player1Points = document.createElement('div')
        player1Points.append('Player1Points ' + dto.player1?.points)
        const player2Points = document.createElement('div')
        player2Points.append('Player2Points ' + dto.player2?.points)
        const googlePoints = document.createElement('div')
        googlePoints.append('GooglePoints ' + dto.google?.points)

        container.append(player1Points, player2Points, googlePoints)

        return container
    }
}

class FinishComponent {
    #props

    constructor(props) {
        this.#props = props
    }
    render(dto) {
        const container = document.createElement('div')
        const player1Points = document.createElement('div')
        player1Points.append('Player1Points ' + dto.player1?.points)
        const player2Points = document.createElement('div')
        player2Points.append('Player2Points ' + dto.player2?.points)
        const googlePoints = document.createElement('div')
        googlePoints.append('GooglePoints ' + dto.google?.points)

        container.append(player1Points, player2Points, googlePoints)

        const buttonResume = document.createElement('button')
        buttonResume.classList.add('button', 'btn-primary')
        buttonResume.append('Resume Game')

        buttonResume.addEventListener('click', () => {
            this.#props?.onresume?.()
        })
        container.append(buttonResume)

        return container
    }
}