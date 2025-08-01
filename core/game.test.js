import {Game} from "./game";
import {GameStatuses} from "./game-statuses";
import {Settings} from "./Settings.js";
import {Position} from "./Position.js";
import {NumberUtility} from "./numberUtility.js";

describe('Game', () => {
    it('should be created and return status SETTING', () => {
        const numberUtility = new NumberUtility()
        const game = new Game(numberUtility);
        expect(game.status).toBe(GameStatuses.SETTINGS);
    });

    it('should be created and return status SETTING', async () => {
        const numberUtility = new NumberUtility()
        const game = new Game(numberUtility);
        await game.start()
        expect(game.status).toBe(GameStatuses.IN_PROGRESS);
    });

    it('google_should_be_in_the_Grid_after_start', async () => {
        const numberUtility = new NumberUtility()
        const game = new Game(numberUtility);
        await game.start();

        expect(game.googlePosition.x).toBeLessThan(game.settings.gridSettings.columnsCount);
        expect(game.googlePosition.x).toBeGreaterThanOrEqual(0);
        expect(game.googlePosition.y).toBeLessThan(game.settings.gridSettings.rowsCount);
        expect(game.googlePosition.y).toBeGreaterThanOrEqual(0);
    });
});

describe('Game.makeGoogleJump()', () => {
    let game;

    beforeEach(() => {
        const numberUtility = new NumberUtility()
        game = new Game(numberUtility);
        game.start(); // Инициализируем игру перед каждым тестом
    });

    afterEach(() => {
        if (game.status === GameStatuses.IN_PROGRESS) {
            game.stop(); // Останавливаем игру после теста при необходимости
            game.status = GameStatuses.SETTINGS
        }
    });

    test('should change google position', () => {
        const initialPosition = {...game.googlePosition};
        game.makeGoogleJump();
        const newPosition = game.googlePosition;

        expect(newPosition).not.toEqual(initialPosition);
    });

    test('should increment google points', () => {
        // Мокаем настройки для быстрого тестирования условия победы
        game.settings.googleSettings.googleWinPoints = 3;

        expect(game.google.points).toBe(0);

        game.makeGoogleJump();
        expect(game.google.points).toBe(1);

        game.makeGoogleJump();
        expect(game.google.points).toBe(2);
    });

    test('should stop game when reaching win points', () => {
        // Устанавливаем небольшой лимит для теста
        game.settings.googleSettings.googleWinPoints = 2;

        expect(game.status).toBe(GameStatuses.IN_PROGRESS);

        game.makeGoogleJump();
        expect(game.status).toBe(GameStatuses.IN_PROGRESS);

        game.makeGoogleJump();
        expect(game.status).toBe(GameStatuses.WIN);
    });

    test('should not allow position collision with players', () => {
        // Проверяем, что Google не появляется на позициях игроков
        for (let i = 0; i < 10; i++) {
            game.makeGoogleJump();
            const googlePos = game.googlePosition;

            // Google не должен совпадать с позициями игроков
            expect(googlePos.equals(game.player1.position)).toBe(false);
            expect(googlePos.equals(game.player2.position)).toBe(false);
        }
    });


});

describe('createUnits', () => {
    let game;

    beforeEach(() => {
        const numberUtility = new NumberUtility()
        game = new Game(numberUtility);
        game.settings = new Settings({
            gridSettings: {
                columnsCount: 3,
                rowsCount: 3
            },
            googleSettings: {
                googleJumpInterval: 1000,
                googleWinPoints: 5
            }
        })
        //создаем моковую функцию с помощью генератора
        const mockPositions = function* () {
            yield new Position({x: 2, y: 2});
            yield new Position({x: 1, y: 1});
            yield new Position({x: 0, y: 0});
        }();

        game.getRandomPosition = (coordinates) => mockPositions.next().value;
        ///
        game.start(); // Инициализируем игру перед каждым тестом
    });

    afterEach(() => {
        if (game.status === GameStatuses.IN_PROGRESS) {
            game.stop(); // Останавливаем игру после теста при необходимости
            game.status = GameStatuses.SETTINGS
        }
    });

    it('should place players in the right places', () => {

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(2);

        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(1);

        expect(game.google.position.x).toBe(0);
        expect(game.google.position.y).toBe(0);
    });

    it('player1 should move', () => {

        //[][][]
        //[][][]
        //[][][x]

        game.movePlayer({playerNumber: 1, direction: 'UP'})
        //[][][]
        //[][][x]
        //[][][]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(1);

        game.movePlayer({playerNumber: 1, direction: 'UP'})
        //[][][x]
        //[][][]
        //[][][]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(0);

        game.movePlayer({playerNumber: 1, direction: 'UP'})
        //[][][x]
        //[][][]
        //[][][]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(0);

        game.movePlayer({playerNumber: 1, direction: 'DOWN'})
        //[][][]
        //[][][x]
        //[][][]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(1);

        game.movePlayer({playerNumber: 1, direction: 'DOWN'})
        //[][][]
        //[][][]
        //[][][x]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'DOWN'})
        //[][][]
        //[][][]
        //[][][x]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'LEFT'})
        //[][][]
        //[][][]
        //[][x][]

        expect(game.player1.position.x).toBe(1);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'LEFT'})
        //[][][]
        //[][][]
        //[x][][]

        expect(game.player1.position.x).toBe(0);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'LEFT'})
        //[][][]
        //[][][]
        //[x][][]

        expect(game.player1.position.x).toBe(0);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'RIGHT'})
        //[][][]
        //[][][]
        //[][x][]

        expect(game.player1.position.x).toBe(1);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'RIGHT'})
        //[][][]
        //[][][]
        //[][][x]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(2);

        game.movePlayer({playerNumber: 1, direction: 'RIGHT'})
        //[][][]
        //[][][]
        //[][][x]

        expect(game.player1.position.x).toBe(2);
        expect(game.player1.position.y).toBe(2);

    });

    it('player2 should move', () => {
        //start position
        // [][][]
        // [][x][]
        // [][][]
        game.movePlayer({ playerNumber: 2, direction: 'UP' })
        // [][x][]
        // [][][]
        // [][][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(0);

        game.movePlayer({ playerNumber: 2, direction: 'UP' })
        // [][x][]
        // [][][]
        // [][][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(0);

        game.movePlayer({ playerNumber: 2, direction: 'DOWN' })
        // [][][]
        // [][x][]
        // [][][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(1);

        game.movePlayer({ playerNumber: 2, direction: 'DOWN' })
        // [][][]
        // [][][]
        // [][x][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(2);

        game.movePlayer({ playerNumber: 2, direction: 'DOWN' })
        // [][][]
        // [][][]
        // [][x][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(2);

        game.movePlayer({ playerNumber: 2, direction: 'LEFT' })
        // [][][]
        // [][][]
        // [x][][]
        expect(game.player2.position.x).toBe(0);
        expect(game.player2.position.y).toBe(2);

        game.movePlayer({ playerNumber: 2, direction: 'LEFT' })
        // [][][]
        // [][][]
        // [x][][]
        expect(game.player2.position.x).toBe(0);
        expect(game.player2.position.y).toBe(2);

        game.movePlayer({ playerNumber: 2, direction: 'RIGHT' })
        // [][][]
        // [][][]
        // [][x][]
        expect(game.player2.position.x).toBe(1);
        expect(game.player2.position.y).toBe(2);

        game.movePlayer({ playerNumber: 2, direction: 'RIGHT' })
        // [][][]
        // [][][]
        // [][x][Y]
        expect(game.player2.position.x).toBe(1);           //Двигаться не может, т.к. здесь др. игрок
        expect(game.player2.position.y).toBe(2);

    });

});

describe('Game.move()', () => {
    let game;

    beforeEach(() => {
        const numberUtility = new NumberUtility()
        game = new Game(numberUtility);
        game.settings = new Settings({
            gridSettings: {
                columnsCount: 3,
                rowsCount: 3
            },
            googleSettings: {
                googleJumpInterval: 1000,
                googleWinPoints: 3
            }
        });

        // Мокаем getRandomPosition для предсказуемых позиций
        const mockPositions = function* () {
            yield new Position({x: 2, y: 2}); // player1
            yield new Position({x: 0, y: 0}); // player2  
            yield new Position({x: 1, y: 1}); // google
        }();

        game.getRandomPosition = (coordinates) => mockPositions.next().value;
        game.start();
    });

    afterEach(() => {
        if (game.status === GameStatuses.IN_PROGRESS) {
            game.stop();
            game.status = GameStatuses.SETTINGS;
        }
    });

    describe('boundary checks', () => {
        it('should not move player beyond grid boundaries', () => {
            // Player1 в правом нижнем углу (2,2)
            expect(game.player1.position.x).toBe(2);
            expect(game.player1.position.y).toBe(2);

            // Попытка движения за правую границу
            game.movePlayer({playerNumber: 1, direction: 'RIGHT'});
            expect(game.player1.position.x).toBe(2);
            expect(game.player1.position.y).toBe(2);

            // Попытка движения за нижнюю границу
            game.movePlayer({playerNumber: 1, direction: 'DOWN'});
            expect(game.player1.position.x).toBe(2);
            expect(game.player1.position.y).toBe(2);

            // Player2 в левом верхнем углу (0,0)
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(0);

            // Попытка движения за левую границу
            game.movePlayer({playerNumber: 2, direction: 'LEFT'});
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(0);

            // Попытка движения за верхнюю границу
            game.movePlayer({playerNumber: 2, direction: 'UP'});
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(0);
        });
    });

    describe('player collision', () => {
        it('should not allow players to occupy same position', () => {
            // Player1 в (2,2), Player2 в (0,0)
            // Двигаем Player2 к Player1
            game.movePlayer({playerNumber: 2, direction: 'RIGHT'}); // (1,0)
            game.movePlayer({playerNumber: 2, direction: 'RIGHT'}); // (2,0)
            game.movePlayer({playerNumber: 2, direction: 'DOWN'});  // (2,1)
            
            expect(game.player2.position.x).toBe(2);
            expect(game.player2.position.y).toBe(1);

            // Попытка занять позицию Player1 (2,2)
            game.movePlayer({playerNumber: 2, direction: 'DOWN'});
            expect(game.player2.position.x).toBe(2);
            expect(game.player2.position.y).toBe(1); // Позиция не изменилась

            // Проверяем, что Player1 все еще на своем месте
            expect(game.player1.position.x).toBe(2);
            expect(game.player1.position.y).toBe(2);
        });
    });

    describe('google collection', () => {
        it('should increment player points when collecting google', () => {
            // Google в (1,1)
            expect(game.google.position.x).toBe(1);
            expect(game.google.position.y).toBe(1);

            // Player1 начинает с 0 очков
            expect(game.player1.points).toBe(0);

            // Двигаем Player1 к Google
            game.movePlayer({playerNumber: 1, direction: 'LEFT'}); // (1,2)
            game.movePlayer({playerNumber: 1, direction: 'UP'});   // (1,1) - позиция Google

            // Проверяем, что очки увеличились
            expect(game.player1.points).toBe(1);
        });

        it('should stop game when player reaches win points', () => {
            // Устанавливаем низкий лимит для теста
            game.settings.googleSettings.googleWinPoints = 1;

            expect(game.status).toBe(GameStatuses.IN_PROGRESS);

            // Двигаем Player1 к Google
            game.movePlayer({playerNumber: 1, direction: 'LEFT'}); // (1,2)
            game.movePlayer({playerNumber: 1, direction: 'UP'});   // (1,1) - позиция Google

            // Игра должна остановиться
            expect(game.status).toBe(GameStatuses.WIN);
        });
    });

    describe('valid movements', () => {
        it('should move player to valid adjacent positions', () => {
            // Player2 в (0,0)
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(0);

            // Движение вправо
            game.movePlayer({playerNumber: 2, direction: 'RIGHT'});
            expect(game.player2.position.x).toBe(1);
            expect(game.player2.position.y).toBe(0);

            // Движение вниз
            game.movePlayer({playerNumber: 2, direction: 'DOWN'});
            expect(game.player2.position.x).toBe(1);
            expect(game.player2.position.y).toBe(1);

            // Движение влево
            game.movePlayer({playerNumber: 2, direction: 'LEFT'});
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(1);

            // Движение вверх
            game.movePlayer({playerNumber: 2, direction: 'UP'});
            expect(game.player2.position.x).toBe(0);
            expect(game.player2.position.y).toBe(0);
        });
    });
});