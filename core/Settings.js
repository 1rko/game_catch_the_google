import {GridSettings} from "./GridSettings.js";
import {GoogleSettings} from "./GoogleSettings.js";

export class Settings {
    constructor({gridSettings, googleSettings}) {
        this.gridSettings = new GridSettings(gridSettings)
        this.googleSettings = new GoogleSettings(googleSettings)
    }
}