import { Citizen } from "../citizens/Citizen";
import { WorldEvent } from "../events/Event";

export function simulateCitizen(
  citizen: Citizen,
  day: number
): WorldEvent {

  const scores = {
    WORK: citizen.hunger + citizen.greed,

    REST: (100 - citizen.energy) + citizen.stress,

    EAT: citizen.hunger * 2,

    CAMPAIGN:
      citizen.ambition + citizen.influence / 2,

    INVEST:
      citizen.wealth / 10 +
      citizen.risk +
      citizen.greed,
  };

 const sortedScores = Object.entries(scores).sort(
  (a, b) => b[1] - a[1]
);

const bestAction = sortedScores[0]?.[0];

if (!bestAction) {
  throw new Error("No action selected");
}

  switch (bestAction) {

    case "WORK":
      citizen.wealth += 50;
      citizen.energy -= 15;
      citizen.hunger += 10;

      return {
        day,
        citizen: citizen.name,
        action: "WORK",
        description:
          `${citizen.name} worked and earned 50 credits.`,
      };

    case "REST":
      citizen.energy += 30;
      citizen.stress -= 20;

      return {
        day,
        citizen: citizen.name,
        action: "REST",
        description:
          `${citizen.name} rested and recovered energy.`,
      };

    case "EAT":
      citizen.hunger -= 30;
      citizen.happiness += 5;

      return {
        day,
        citizen: citizen.name,
        action: "EAT",
        description:
          `${citizen.name} enjoyed a meal.`,
      };

    case "CAMPAIGN":
      citizen.influence += 10;
      citizen.stress += 5;

      return {
        day,
        citizen: citizen.name,
        action: "CAMPAIGN",
        description:
          `${citizen.name} gained political influence.`,
      };

    case "INVEST":

  citizen.wealth -= 50;

  const success = Math.random();

  if (success > 0.4) {

    citizen.wealth += 120;

    return {
      day,
      citizen: citizen.name,
      action: "INVEST",
      description:
        `${citizen.name} made a profitable investment.`,
    };
  }

  return {
    day,
    citizen: citizen.name,
    action: "INVEST",
    description:
      `${citizen.name} lost money in a failed investment.`,
  };


      return {
        day,
        citizen: citizen.name,
        action: "INVEST",
        description:
          `${citizen.name} made a successful investment.`,
      };

    default:
      return {
        day,
        citizen: citizen.name,
        action: "REST",
        description:
          `${citizen.name} did nothing.`,
      };
  }
}