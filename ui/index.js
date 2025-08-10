import {View} from "./view.js";
import {Controller} from "./controller.js";
import {GameProxi} from "./game-proxi.js";

//COMPOSITION ROOT

const view = new View();

const game = new GameProxi()

const controller = new Controller(view, game);

const intervalId = setInterval(() => {
    if (game.inishialized) {
        controller.init()
        clearInterval(intervalId);
    }
}, 100)


