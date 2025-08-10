//import {Controller} from "./controller.js";
import {NumberUtility} from '../core/numberUtility.js';
import {Game} from '../core/game.js';

const numberUtility = new NumberUtility()
const game = new Game(numberUtility)
//game.start()

// const controller = new Controller(view, game);
// controller.init()

import {WebSocketServer} from 'ws';

function createDTO() {
    const dto = {
        status: game.status,
        settings: game.settings,
        google: game.google,
        player1: game.player1,
        player2: game.player2,
    }

    return dto
}

// Создаем WebSocket сервер на порту 8080
const channel = new WebSocketServer({port: 8080});

// Обработчик подключения клиентов
channel.on('connection', (channel) => {
    //Подписываемся на изменения в игре
    game.subscribe(() => {
        channel.send(JSON.stringify(createDTO()));
    })
    // Отправляем данные клиенту (преобразуя объект в JSON строку)


    // Можно добавить обработчик входящих сообщений от клиента
    channel.on('message', (message) => {
        const action = JSON.parse(message.toString());
        switch (action.type) {
            case 'START': {
                game.start();
            }
                break
            case 'STOP': {
                game.stop();
            }
                break
            case 'MOVE': {
                game.movePlayer(action.payload);
            }
                break
            case 'RESUME': {
                game.resume();
            }
                break
        }
    });

    channel.send(JSON.stringify(createDTO()));
})
;

// Выводим сообщение о запуске сервера
console.log('WebSocket server is running on ws://localhost:8080');


