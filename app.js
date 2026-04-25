function send() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");
  const mikael = document.getElementById("mikael");

  const text = input.value.trim();
  if (text === "") return;

  addMessage(text, "user");
  input.value = "";

  // 反応：ピクッ
  mikael.classList.add("react");

  setTimeout(() => {
    mikael.classList.remove("react");
    mikael.classList.add("talk");
  }, 180);

  // たまに左を見る
  const lookLeft = Math.random() < 0.35;
  if (lookLeft) {
    setTimeout(() => {
      mikael.classList.add("look-left");
    }, 350);
  }

  setTimeout(() => {
    addMessage("承知いたしました、Yuka様。", "bot");

    mikael.classList.remove("talk");
    mikael.classList.remove("look-left");

    chat.scrollTop = chat.scrollHeight;
  }, 900);
}

function addMessage(text, type) {
  const chat = document.getElementById("chat");

  const msg = document.createElement("div");
  msg.className = "message " + type;
  msg.innerText = text;

  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}