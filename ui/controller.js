export class Controller {
    #view
    #model

    constructor(view, model) {
        this.#view = view
        this.#model = model

        this.#model.subscribe(() => {
            this.#render()
        })

        this.#model.subscribe(() => {
            console.log('rendered')
        })

        this.#view.onstart = () => {
            this.#model.start()
        }

        this.#view.onplayermove = ({playerNumber, direction}) => {
            this.#model.movePlayer({playerNumber, direction})
        }

        this.#view.onresume = () => {
            this.#model.resume()
        }
    }

    init() {
        this.#render()
    }

    #render() {
        const dto = {
            status: this.#model.status,
            settings: this.#model.settings,
            google: this.#model.google,
            player1: this.#model.player1,
            player2: this.#model.player2,
        }
        this.#view.render(dto)
    }
}