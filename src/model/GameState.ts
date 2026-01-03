import { Player } from "./Player";
export class GameState {
    public currentSceneId: string = "introScene";
    public visitedScenes: Set<string>;
    public player: Player;
    
    constructor() {
        this.currentSceneId = "intro";
        this.visitedScenes = new Set();
        this.player = new Player();
    }
}
