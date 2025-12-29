let fighters = [
  "🧜‍♀️",
  "🧙‍♂️",
  "🧛‍♂️",
  "🧟‍♀️",
  "🧞‍♂️",
  "🧑‍🦯‍➡️",
  "😊",
  "❤️",
  "🤖",
  "💀",
  "👽",
  "👺",
  "👹",
  "👾",
  "🙉",
  "🐺",
  "🐷",
  "🐔",
  "🐲",
  "🐒",
  "🦧",
  "🦮",
  "🐩",
  "🐕",
  "🐈",
  "🐈‍⬛",
  "🐅",
];

let stage = document.getElementById("stage");
let fightBtn = document.getElementById("fightButton");

fightBtn.addEventListener("click", () => {
  let fighter1 = Math.floor(Math.random() * fighters.length);
  let fighter2 = Math.floor(Math.random() * fighters.length);
  stage.textContent =
    fighters[fighter1] + " " + "vs" + " " + fighters[fighter2];
  " " + "vs" + fighter2;
});

const reloadBtn = document.getElementById("reload");
reloadBtn.addEventListener("click", () => {
  window.location.reload();
});
