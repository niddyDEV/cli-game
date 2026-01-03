import { Scene } from "../../model/Scene";

export const introScene: Scene = {
    id: "intro",
    description: "Вы проснулись в своей квартире на 16-ом этаже в городе Найт-Сити.",
    actions: [
        { text:"Пойти в кабинет", targetSceneId: "cabinet" },
        { text:"Пойти в ванну", targetSceneId: "bathroom" }
    ]
}