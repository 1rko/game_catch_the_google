import {GameStatuses} from "../../core/game-statuses.js";
import {directions} from "../../core/moveDirections.js";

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
        }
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
        buttonStart.classList.add('btn', 'btn-primary')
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

                if (dto.google?.position.equals({x, y})) {
                    cell.append('🟢')
                } else if (dto.player1?.position.equals({x, y})) {
                    cell.append('🔴')
                } else if (dto.player2?.position.equals({x, y})) {
                    cell.append('player2')
                } else {
                    cell.append('x')
                }

                row.append(cell)
            }
            container.append(row)
        }
        return container
    }
}