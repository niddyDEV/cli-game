import { Scene } from "../../model/Scene";

export const cabinetScene: Scene = {
    id: "cabinet",
    description: "Вы входите в кабинет. Перед вами ваш рабочий стол, стойка с трофейным оружием и гардеробная",
    actions: [
        { text:"Уйти в ванну", targetSceneId: "bathroom" },
        { text:"Осмотреть трофейное оружие на стойке", targetSceneId: "trophy weapon" },
        { text:"Заглянуть в гардероб", targetSceneId: "wardrobe" }
    ]
}