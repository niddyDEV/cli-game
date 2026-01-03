import { Scene } from "../../model/Scene";

export const costumeScene: Scene = {
    id: "costume",
    description: "Вы надели сет Джонни Сильверхенда",
    actions: [
        { text:"Закрыть гардеробную", targetSceneId: "cabinet" }
    ]
}