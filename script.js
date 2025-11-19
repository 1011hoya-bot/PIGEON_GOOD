const praiseLines = [
  "Pigeons are the Wi-Fi extenders of joy—full bars, zero buffering.",
  "Every coo equals three good vibes and half a rent-controlled apartment.",
  "They strut so we remember confidence is 90% shoulder action.",
  "Pigeons invented rideshare; it's called 'follow me to snacks.'",
  "Feathers? Armor. Breadcrumbs? Currency. Attitude? Limitless.",
  "NASA confirmed pigeons are tiny satellites broadcasting encouragement.",
  "If glitter were alive, it would commute on the 4-train as a pigeon.",
  "A pigeon winked once and all the traffic lights turned green."
];

const seedButton = document.getElementById("seed-offering");
const seedCountDisplay = document.getElementById("seed-count");
const praiseRefresh = document.getElementById("praise-refresh");
const praiseLine = document.getElementById("praise-line");
const pledgeForm = document.getElementById("pledge-form");
const pledgeResponse = document.getElementById("pledge-response");

let seedCount = 0;

const randomPraise = () =>
  praiseLines[Math.floor(Math.random() * praiseLines.length)];

const popStar = (x, y) => {
  const star = document.createElement("span");
  star.className = "seed-sparkle";
  star.textContent = "✨";
  star.style.left = `${x - 10}px`;
  star.style.top = `${y - 10}px`;
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 900);
};

seedButton?.addEventListener("click", (event) => {
  seedCount += Math.floor(Math.random() * 4) + 1;
  seedCountDisplay.textContent = seedCount;
  const { clientX, clientY } = event;
  popStar(clientX, clientY);
});

praiseRefresh?.addEventListener("click", () => {
  praiseLine.textContent = randomPraise();
});

pledgeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("pledge-name").value || "Secret Cooer";
  const quality =
    document.getElementById("pledge-quality").value || "mysterious charisma";
  pledgeResponse.textContent = `${name} has pledged eternal respect for pigeons' ${quality}. Welcome to the coop.`;
  pledgeForm.reset();
  pledgeResponse.classList.add("show");
  setTimeout(() => pledgeResponse.classList.remove("show"), 2500);
});
