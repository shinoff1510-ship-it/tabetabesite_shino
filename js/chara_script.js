/* =================================
   キャラクター設定
================================= */

const character = document.querySelector("#character");
const balloon = document.querySelector("#balloon");
const balloonText = document.querySelector("#balloonText");

// 通常セリフだけ取得（MAX専用セリフは除外）
const talkElements = document.querySelectorAll(
  '.talk-data:not([data-max="true"])'
);

let lastIndex = -1;


/* =================================
   通常時：キャラクターをタップ
================================= */

if (character) {

  character.addEventListener("click", () => {

    // MAXなら何もしない
    const gauge = parseInt(localStorage.getItem("gauge"), 10) || 0;
    if (gauge >= 10) return;

    // ランダムでセリフを選ぶ
    let index;

    do {
      index = Math.floor(Math.random() * talkElements.length);
    } while (index === lastIndex && talkElements.length > 1);

    lastIndex = index;

    const selected = talkElements[index];
    const message = selected.innerHTML.trim();
    const emotion = selected.dataset.emotion;

    // セリフ変更
    balloonText.innerHTML = message;

    // テキストアニメーション
    balloonText.classList.remove("show");
    void balloonText.offsetWidth;
    balloonText.classList.add("show");

    // 吹き出しアニメーション
    balloon.classList.remove("show");
    void balloon.offsetWidth;
    balloon.classList.add("show");

    // 表情切り替え
    character.classList.remove(
      "is-chara_01",
      "is-chara_02",
      "is-chara_03",
      "is-chara_04",
      "is-chara_05",
      "is-chara_06",
      "is-chara_max"
    );

    character.classList.add(`is-${emotion}`);

    // キャラぴょん
    character.classList.remove("jump");
    void character.offsetWidth;
    character.classList.add("jump");

  });

}


/* =================================
   MAX時：専用キャラクター・セリフ
================================= */

function showMaxCharacter() {

  if (!character || !balloon || !balloonText) return;

  const gauge = parseInt(localStorage.getItem("gauge"), 10) || 0;
  if (gauge < 10) return;

  // MAX専用セリフを取得
  const maxTalk = document.querySelector(
    '.talk-data[data-max="true"]'
  );

  if (!maxTalk) return;

  // MAX専用セリフに変更
  balloonText.innerHTML = maxTalk.innerHTML.trim();

  // 通常の表情を解除
  character.classList.remove(
    "is-chara_01",
    "is-chara_02",
    "is-chara_03",
    "is-chara_04",
    "is-chara_05",
    "is-chara_06"
  );

  // MAX専用画像に切り替え
  character.classList.add("is-chara_max");

  // セリフアニメーション
  balloonText.classList.remove("show");
  void balloonText.offsetWidth;
  balloonText.classList.add("show");

  // 吹き出しアニメーション
  balloon.classList.remove("show");
  void balloon.offsetWidth;
  balloon.classList.add("show");

}

