const button = document.querySelector("#mystery-button");
const label = document.querySelector("#button-label");
const counter = document.querySelector("#count");
const message = document.querySelector("#message");
const flash = document.querySelector("#flash");
const milestone = document.querySelector("#milestone");

const messages = [
  "今のは見なかったことにしよう", "まだ押すんや", "誰が数えてると思う？",
  "それ、本当に君が押した？", "今日はやめとけ", "押した責任は取らん",
  "……", "今ちょっと動いた？", "ボタンは覚えている", "もう遅いかも",
];
const labels = ["やめとけ", "もう一回", "押した？", "だめ", "続ける", "知らんで", "？", "まだ押すな"];
const colors = ["#080b16", "#10101c", "#071512", "#180d16", "#101624", "#171309", "#0e0b19"];
let count = 0;
let rotation = 0;
let size = 1;

const pick = items => items[Math.floor(Math.random() * items.length)];
const replay = (element, className) => {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
};

function say(text) {
  message.textContent = text;
  replay(message, "pop");
}

const effects = [
  () => { document.body.style.backgroundColor = pick(colors); },
  () => {
    const x = (Math.random() - .5) * Math.min(innerWidth * .35, 220);
    const y = (Math.random() - .5) * Math.min(innerHeight * .22, 130);
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
  },
  () => { size = Math.min(1.55, size + .25); button.style.scale = size; },
  () => { size = Math.max(.52, size - .22); button.style.scale = size; },
  () => replay(document.body, "shake"),
  () => say(pick(messages)),
  () => replay(flash, "active"),
  () => { label.textContent = pick(labels); button.setAttribute("aria-label", label.textContent); },
  () => { rotation += pick([90, 180, 270, 360, -180]); button.style.rotate = `${rotation}deg`; },
];

function showMilestone(number) {
  milestone.textContent = number === 50 ? "50…？" : `${number}`;
  replay(milestone, "show");
  say(number === 50 ? "おめでとう。とは言ってない。" : `${number}回。誰が数えてると思う？`);
  if (number === 50) {
    document.body.classList.add("fifty");
    setTimeout(() => document.body.classList.remove("fifty"), 4200);
  }
}

button.addEventListener("click", () => {
  if (Math.random() < .09) {
    say("何も起きなかった");
    return;
  }

  count += 1;
  if (Math.random() < .08) {
    count -= 1;
    say("押してないことにしました");
  } else {
    const amount = 1 + Math.floor(Math.random() * 3);
    [...effects].sort(() => Math.random() - .5).slice(0, amount).forEach(effect => effect());
  }

  counter.textContent = String(count).padStart(2, "0");
  if (count > 0 && count % 10 === 0) showMilestone(count);
});
