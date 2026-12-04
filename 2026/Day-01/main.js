import fs from 'fs';

// Step 1: load the input data to an array of numbers.
const data = fs.readFileSync('./input.txt', 'utf8');
const dataArray = data
  .split("\n")
  .map(item => Number(item));

// Step 2: Build a counter object
const counterObject = {};

for (const number of dataArray) {
  if (counterObject[number] === undefined) {
    counterObject[number] = 0;
  }
  counterObject[number]++;
}

// Step 3: Convert counterObject to an array
const pairs = [];
for (const id of Object.keys(counterObject)) {
  const pair = { id: id, count: counterObject[id] };
  pairs.push(pair);
}

// Step 4: use sort?
const pairsSortedAsc = [...pairs];
const pairsSortedDesc = [...pairs];
pairsSortedAsc.sort((a, b) => b.count - a.count);
pairsSortedDesc.sort((a, b) => a.count - b.count);

// Step 5, take the top 3 items and multiple them to get the answer
const resultPart1 = Number(pairsSortedAsc[0].id) * Number(pairsSortedAsc[1].id) * Number(pairsSortedAsc[2].id);
const resultPart2 = Number(pairsSortedDesc[0].id) * Number(pairsSortedDesc[1].id) * Number(pairsSortedDesc[2].id);

console.log("Part 1 = ", resultPart1);
console.log("Part 2 = ", resultPart2);
