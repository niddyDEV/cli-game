import { Scene } from "../model/Scene";
import { Action } from "../model/Action";
import { scenes }   from "../data/scenes/index";
import { GameState } from "../model/GameState";

export class GameController {
    public currentScene: Scene;
    public gameState: GameState;

    constructor() {
        this.gameState = new GameState();
        
        // Отладочная информация
        console.log("Ищем сцену:", this.gameState.currentSceneId);
        console.log("Доступные сцены:", Object.keys(scenes));
        
        const initialScene = scenes[this.gameState.currentSceneId as keyof typeof scenes];
        
        if (!initialScene) {
            throw new Error(`Начальная сцена не найдена: ${this.gameState.currentSceneId}. Доступные: ${Object.keys(scenes).join(', ')}`);
        }
        
        this.currentScene = initialScene;
    }

    public startGame(): void {
        this.renderCurrentScene();
    }

    public getCurrentScene(): Scene {
        return this.currentScene;
    }

    public handlePlayerChoice(actionIndex: number): void {
        // console.log(`Обрабатываем выбор: ${actionIndex}`); // отладка
        
        // if (actionIndex < 0 || actionIndex >= this.currentScene.actions.length) {
        //     console.log("Неверный выбор!");
        //     return;
        // }

        // const action = this.currentScene.actions[actionIndex];
        // console.log(`Выбрано действие: ${action.text}`); // отладка
        // console.log(`Целевая сцена: ${action.targetSceneId}`); // отладка
        // if (action.effects) {
        //     if (action.effects.addItem) {
        //         this.gameState.player.addItem(action.effects.addItem);
        //     }
        //     if (action.effects.removeItem) {
        //         this.gameState.player.removeItem(action.effects.removeItem);
        //     }
        // }

        // const nextScene = this.getSceneById(action.targetSceneId);
        // console.log(`Найдена следующая сцена: ${nextScene.id}`); // отладка
        
        // this.currentScene = nextScene;
        // this.gameState.currentSceneId = this.currentScene.id;
        
        // this.renderCurrentScene(); // Перерисовываем сцену

        // console.log("ТЕСТ: Сцена должна обновиться!");
        // this.renderCurrentScene();
        console.log(`Вы выбрали: ${actionIndex}`);
        this.renderCurrentScene(); // Просто перерисуем ту же сцену
    }

    private getSceneById(sceneId: string): Scene {
        const scene = scenes[sceneId as keyof typeof scenes];
        if (!scene) {
            throw new Error(`Сцена с id ${sceneId} не найдена!`);
        }
        return scene;
    }

    private renderCurrentScene(): void {
        console.log("\n" + "=".repeat(50));
        console.log(this.currentScene.description);
        console.log("-".repeat(50));
        
        this.currentScene.actions.forEach((action, index) => {
            console.log(`${index + 1}. ${action.text}`);
        });
        
        console.log("=".repeat(50));
    }
}

