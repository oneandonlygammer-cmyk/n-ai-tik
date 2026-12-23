require("dotenv").config();

const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages || [];

    const prompt = messages
      .map((message) => {
        return `${message.role}: ${message.content}`;
      })
      .join("\n");

    const response = await ai.models.generateContent({
     model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      reply: response.text,
    });
  } catch (error) {
    console.error("GEMINI ERROR:", error);
    res.status(500).json({
      error: "AI response failed",
    });
  }
});

  const server = app.listen(process.env.PORT || 3000, () => {
  console.log("AskNova running at http://localhost:3000");
});

server.on("close", () => {
  console.log("SERVER CLOSED!");
});

server.on("error", (error) => {
  console.log("SERVER ERROR:", error);
});
