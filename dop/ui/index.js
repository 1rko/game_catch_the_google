import {View} from "./view.js";
import {Controller} from "./controller.js";
import {NumberUtility} from "../../core/numberUtility.js";
import {Game} from "../../core/game.js";

const view = new View();

const numberUtility = new NumberUtility()
const game = new Game(numberUtility)

const controller = new Controller(view, game);
controller.init()