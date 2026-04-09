const message = document.querySelector("#message");
const audio = new Audio("./audio.mp3");

const wrongMessages = [
  "Gaalat Galat Galat ❌",
  "Mar ja kya, kya kar raha 🤡",
  "Matlab Name duba diya ghar walon ka 💀",
  "Isse acha Ghar pe jake Sutti Babu 📉",
  "Tu Yaha pe hai kyu ye bata 🤖",
  "Tere se nahi ho payega 😬",
];

function wrongAnswer() {
  const randomIndex = Math.floor(Math.random() * wrongMessages.length);

  message.innerHTML = wrongMessages[randomIndex];
  message.style.color = "#dc3545";

  setTimeout(() => {
    message.innerHTML = "Choose the correct option";
    message.style.color = "#666";
  }, 3000);
}
const saatCrimg = new Image();
function playAudio() {
  audio
    .play()
    .catch((error) =>
      console.log("Audio play failed (maybe path is wrong):", error),
    );
  message.innerHTML = "Crazzy kar diya bhai, 7 Crore! ";
  message.style.color = "#28a745";
  message.appendChild(saatCrimg);
  appendGif();
}
function appendGif() {
  saatCrimg.src = "./am.gif";

  saatCrimg.style.width = "100%";
  saatCrimg.style.borderRadius = "12px";
  saatCrimg.style.marginTop = "15px";
  saatCrimg.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
  message.appendChild(saatCrimg);
}
