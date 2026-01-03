import { Scene } from "../../model/Scene";
import { Action } from "../../model/Action";

export const wardrobeScene: Scene = {
    id: "wardrobe",
    description: "Перед вами висят костюмы из разных эпох вашей истории, больше всего выделяется полный сет Джонни Сильверхенда",
    actions: [
        { text:"Закрыть гардеробную", targetSceneId: "cabinet" },
        { text:"Надеть сет Джонни", targetSceneId: "wardrobe", effects: { addItem:"Костюм Джонни Сильверхенда"} }
    ]
}