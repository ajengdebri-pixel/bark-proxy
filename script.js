// === ARRZQY AI VOICE (Bark Version) ===
// Pastikan kamu sudah isi token Hugging Face Bark
const HF_TOKEN = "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";
const MODEL_URL = "https://api-inference.huggingface.co/models/suno/bark-small";

// ambil elemen dari HTML kamu
const textInput = document.querySelector("textarea");
const voiceSelect = document.querySelector("select");
const convertBtn = document.querySelector(".convert-btn, #convert-btn, button");
const playBtn = document.querySelector(".play-btn");
const stopBtn = document.querySelector(".stop-btn");
const outputName = document.querySelector("#output-name");
const statusMessage = document.createElement("p");
document.body.appendChild(statusMessage);

let audio = null;

// === Event tombol Convert ===
if (convertBtn) {
  convertBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();
    if (!text) {
      alert("Masukkan teks terlebih dahulu!");
      return;
    }

    convertBtn.disabled = true;
    convertBtn.textContent = "⏳ Sedang memproses...";

    try {
      const response = await fetch(MODEL_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
      });

      if (!response.ok) throw new Error("Gagal memanggil Bark API");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      audio = new Audio(url);
      audio.play();

      statusMessage.textContent = "✅ Suara berhasil diputar!";
    } catch (err) {
      console.error(err);
      alert("❌ Gagal membuat suara!");
    }

    convertBtn.disabled = false;
    convertBtn.textContent = "Convert";
  });
}

// === Tombol Play / Stop ===
if (playBtn) {
  playBtn.addEventListener("click", () => {
    if (audio) audio.play();
  });
}
if (stopBtn) {
  stopBtn.addEventListener("click", () => {
    if (audio) audio.pause();
    if (audio) audio.currentTime = 0;
  });
}
