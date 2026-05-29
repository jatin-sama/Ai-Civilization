import { Citizen } from "../citizens/Citizen";

export function worldTick(citizen: Citizen) {

  citizen.hunger += 5;

  citizen.energy -= 5;

  citizen.stress += 3;

  citizen.happiness -= 1;

}