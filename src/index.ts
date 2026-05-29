import { citizens } from "./citizens/citizens";
import { simulateCitizen } from "./simulation/simulator";
import { worldTick } from "./world/worldTick";

const TOTAL_DAYS = 10;

for (let day = 1; day <= TOTAL_DAYS; day++) {

  console.log("\n====================");
  console.log(`DAY ${day}`);
  console.log("====================\n");

  for (const citizen of citizens) {

    const event = simulateCitizen(citizen, day);

    console.log(event.description);

    worldTick(citizen);

    console.log(
      `   [Energy:${citizen.energy} Hunger:${citizen.hunger} Stress:${citizen.stress} Wealth:${citizen.wealth}]`
    );
  }
}