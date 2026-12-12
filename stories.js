// 選択画面用の遷移処理
// GitHub Pages で公開した各リポジトリのURLに置き換えてください。
const GAME_URL = "https://s245054.github.io/train-seat-game/";
const NOVEL_URL = "https://kita9monotetsu9.github.io/kitamono13novel-home/novel.html";

function setupChoicePage() {
  const choicePage = document.querySelector(".choice-page");
  if (!choicePage) return;

  const clockHands = {
    hour: document.querySelector(".clock-hand-hour"),
    minute: document.querySelector(".clock-hand-minute"),
    second: document.querySelector(".clock-hand-second"),
  };

  // 時計の針が選択画面にある場合だけ動かします。
  if (clockHands.hour && clockHands.minute && clockHands.second) {
    const updateClock = () => {
      const now = new Date();
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
      const minutes = now.getMinutes() + seconds / 60;
      const hours = (now.getHours() % 12) + minutes / 60;

      clockHands.hour.style.transform = `translateX(-50%) rotate(${hours * 30}deg)`;
      clockHands.minute.style.transform = `translateX(-50%) rotate(${minutes * 6}deg)`;
      clockHands.second.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
    };

    updateClock();
    window.setInterval(updateClock, 250);
  }

  document.querySelectorAll(".choice-link").forEach((button) => {
    button.addEventListener("click", (event) => {
      if (!event.isTrusted) return;

      // 元の stories.js で小説リンクに使われていた識別子を利用します。
      const isNovelChoice = button.dataset.destination === "./novel.html";
      const destination = isNovelChoice ? NOVEL_URL : GAME_URL;

      if (isNovelChoice) {
        sessionStorage.setItem("monorailNovelNavigation", "allowed");
      }

      window.location.assign(destination);
    });
  });
}

setupChoicePage();
