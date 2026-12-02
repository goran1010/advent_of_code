import { readFileSync } from "fs";
import { dirname } from "path";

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
  previousStation: string,
  currentStation: string,
): number {
  const indexOfPreviousStation = stationPattern.indexOf(previousStation);
  const indexOfCurrentStation = stationPattern.indexOf(currentStation);

  if (indexOfPreviousStation === indexOfCurrentStation) {
    return MAX_DISTANCE;
  }
  if (indexOfPreviousStation < indexOfCurrentStation) {
    return indexOfCurrentStation - indexOfPreviousStation;
  }
  return indexOfCurrentStation + MAX_DISTANCE - indexOfPreviousStation;
}

const distanceTraveled = calculateDistanceTraveled(input);
console.log(distanceTraveled);
