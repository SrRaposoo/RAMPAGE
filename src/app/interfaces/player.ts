import { Weapon } from "./weapon";

export interface Player {
    lifepoint: number,
    alive: boolean,
    stamina: number,
    weapons: Weapon,
}
