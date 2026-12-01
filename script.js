"use strict";

const WIN_SCORE = 3;
const MIN = 1, MAX = 6;
const NAME_MAX = 20;

const userNameEl = document.getElementById("userName");
const userScoreEl = document.getElementById("userScore");
const compScoreEl = document.getElementById("compScore");
const userImg = document.getElementById("userImg");
const compImg = document.getElementById("compImg");
const msg = document.getElementById("msg");
const genBtn = document.getElementById("generate");
const restartBtn = document.getElementById("restart");

let userScore = 0, compScore = 0, playerName = "User", gameOver = false;

function rnd(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function askName() {
  let cancels = 0;
  while (true) {
    let v = prompt("Введіть ваше ім'я (1–" + NAME_MAX + " символів):");
    if (v === null) {
      if (++cancels >= 2) return "User";
      alert("Ім'я обов'язкове. Спробуйте ще раз.");
      continue;
    }
    v = v.trim().replace(/\s+/g, " ");
    if (v === "") { alert("Ім'я не може бути порожнім."); continue; }
    if (v.length > NAME_MAX) { alert("Ім'я занадто довге (максимум " + NAME_MAX + " символів)."); continue; }
    if (/^\d+$/.test(v)) { alert("Ім'я не може складатися лише з цифр."); continue; }
    return v;
  }
}

function showDice(img, n, win) {
  img.src = "dice" + n + (win ? "w" : "") + ".png";
  img.alt = "Випало " + n;
}

function play() {
  if (gameOver) return;
  const u = rnd(MIN, MAX);
  const c = rnd(MIN, MAX);
  showDice(userImg, u, u > c);
  showDice(compImg, c, c > u);

  if (u > c) {
    userScore++;
    msg.textContent = "Раунд за тобою, " + playerName + "! (" + u + " : " + c + ")";
  } else if (c > u) {
    compScore++;
    msg.textContent = "Раунд забирає темрява… (" + u + " : " + c + ")";
  } else {
    msg.textContent = "Нічия (" + u + " : " + c + ") — туман приховав переможця.";
  }
  userScoreEl.textContent = userScore;
  compScoreEl.textContent = compScore;

  if (userScore === WIN_SCORE || compScore === WIN_SCORE) endGame();
}

function endGame() {
  gameOver = true;
  restartBtn.hidden = false;
  msg.textContent = userScore === WIN_SCORE
    ? "Перемога! " + playerName + " залишає цвинтар живим, рахунок " + userScore + ":" + compScore
    : "Комп'ютер виграє гру " + compScore + ":" + userScore + ". Привіт із того світу…";
}

function resetGame() {
  userScore = compScore = 0;
  gameOver = false;
  userScoreEl.textContent = "0";
  compScoreEl.textContent = "0";
  showDice(userImg, 1, false);
  showDice(compImg, 1, false);
  msg.innerHTML = "&nbsp;";
  restartBtn.hidden = true;
}

genBtn.addEventListener("click", play);
restartBtn.addEventListener("click", resetGame);
window.addEventListener("load", function () {
  playerName = askName();
  userNameEl.textContent = playerName;
});