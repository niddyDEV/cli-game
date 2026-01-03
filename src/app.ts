import { GameController } from './controller/GameController.js';
import { ConsoleView } from './view/ConsoleView.js';

class GameApp {
    private gameController: GameController;
    private consoleView: ConsoleView;

    constructor() {
        this.gameController = new GameController();
        this.consoleView = new ConsoleView();
    }

    public async start(): Promise<void> {
        console.log("Добро пожаловать в текстовый квест!");
        
        this.gameController.startGame();
        
        await this.gameLoop();
        
        this.consoleView.close();
    }

    private async gameLoop(): Promise<void> {
        while (true) {
            const input = await this.consoleView.getUserInput("\nВаш выбор: ");
            const choice = parseInt(input) - 1;

            if (isNaN(choice)) {
                console.log("Пожалуйста, введите число!");
                continue;
            }

            this.gameController.handlePlayerChoice(choice);
            console.log("Управление вернулось в gameLoop");
        }
    }
}

// Запуск игры
const game = new GameApp();
game.start().catch(console.error);