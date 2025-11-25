const diceDisplay = document.getElementById("diceDisplay");
const rollButtom = document.getElementById("rollButtom");
const historyList = document.getElementById("historyList");
const nohistoy = document.getElementById("nohistoy");

const doPositions = {
  1: [{ cx: 50, cy: 50 }],
  2: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 75 },
  ],
  3: [
    { cx: 25, cy: 25 },
    { cx: 50, cy: 50 },
    { cx: 75, cy: 75 },
  ],
  4: [
    { cx: 25, cy: 25 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 25 },
    { cx: 75, cy: 75 },
  ],
  5: [
    { cx: 25, cy: 25 },
    { cx: 25, cy: 75 },
    { cx: 50, cy: 50 },
    { cx: 75, cy: 25 },
    { cx: 75, cy: 75 },
  ],
  6: [
    { cx: 25, cy: 25 },
    { cx: 25, cy: 75 },
    { cx: 25, cy: 50 },
    { cx: 75, cy: 25 },
    { cx: 75, cy: 50 },
    { cx: 75, cy: 75 },
  ],
};

//1,2,3,4,5,6
function createDiceSVG(value) {
  const dots = doPositions[value] || doPositions[1];
}
