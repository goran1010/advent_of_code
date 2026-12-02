import { readFileSync } from "fs";

const input = readFileSync("./input.txt", {
  encoding: "utf-8",
});

const arrayStrings = input.split("\n").map((id) => Number(id));

interface ID {
  id: number;
  count: number;
}
type ResultArray = ID[];

const resultArray: ResultArray = [];

arrayStrings.forEach((id) => {
  if (idExistsInResults(id)) {
    increaseCountOf(id);
  } else resultArray.push({ id, count: 1 });
});

resultArray.sort((a, b) => b.count - a.count);

const resultMostCommon = resultArray.slice(0, 3).reduce((prev, current) => {
  return prev * current.id;
}, 1);

const resultLeastCommon = resultArray
  .slice(resultArray.length - 4, resultArray.length - 1)
  .reduce((prev, current) => {
    return prev * current.id;
  }, 1);
console.log(resultMostCommon, resultLeastCommon);

function idExistsInResults(id: number): boolean {
  let exists = false;
  resultArray.forEach((element) => {
    if (element.id === id) {
      exists = true;
    }
  });
  return exists;
}

function increaseCountOf(id: number): void {
  resultArray.forEach((element) => {
    if (element.id === id) {
      element.count++;
    }
  });
}
