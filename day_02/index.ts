import { readFileSync } from "fs";

const stationPattern = "roygbv";
const MAX_DISTANCE = stationPattern.length;
const input = readFileSync("./input.txt", { encoding: "utf-8" }).trim();

function calculateDistanceTraveled(currentInput: string) {
  let currentDistance = 0;
  let previousStation = "r";
  const inputArray = currentInput.split("");
  inputArray.forEach((currentStation) => {
    currentDistance += calculateNewDistance(previousStation, currentStation);
    previousStation = currentStation;
  });
  return currentDistance;
}

function calculateNewDistance(
  currentStation: string,
  nextStation: string,
): number {
  const indexOfCurrentStation = stationPattern.indexOf(currentStation);
  const indexOfNextStation = stationPattern.indexOf(nextStation);

  if (indexOfCurrentStation === indexOfNextStation) {
    return MAX_DISTANCE;
  }
  if (indexOfCurrentStation < indexOfNextStation) {
    return indexOfNextStation - indexOfCurrentStation;
  }
  return indexOfNextStation + MAX_DISTANCE - indexOfCurrentStation;
}

const distanceTraveled = calculateDistanceTraveled(input);
console.log(distanceTraveled);
