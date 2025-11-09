// api.js — proxy untuk Bark
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const HF_TOKEN = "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"; // ganti dengan token kamu
const MODEL_URL = "https://api-inference.huggingface.co/models/suno/bark-small";

app.post("/bark", async (req, res) => {
  const text = req.body.text;
  if (!text) return res.status(400).send("Text is required");

  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: text }),
    });

    const arrayBuffer = await response.arrayBuffer();
    res.setHeader("Content-Type", "audio/mpeg");
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

app.listen(3000, () => console.log("✅ Bark proxy running on port 3000"));
