import {Scene} from "../../model/Scene";

export const trophyScene: Scene = {
    id: "trophy",
    description: "Вы осматриваетесь трофейное оружие и видите, что оно принадлежит Джонни Сильверхенду. Вы забираете его с собой.",
    actions: [
        { text:"Вернуться к осмотру кабинета", targetSceneId: "cabinet" }
    ]
}