import { Scene, Action } from "../../model/Scene";

export const bathroomScene: Scene = {
    id: "bathroom",
    description: "Вы входите в ванну. Перед вами висит зеркало и вы видите себя - Вас зовут Ви, вы наемница в городе Найт-Сити.",
    actions: [
        { text:"Уйти в кабинет", action: "cabinet" }
    ]
}