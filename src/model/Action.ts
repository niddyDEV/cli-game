export interface Action {
    text: string;
    targetSceneId: string;
    effects?: {
        addItem?: string;
        revoveItem?: string;
    };
}