import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Mini Mind AI Backend is running!"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { model, message } = req.body;

    if (!model || !message || !message.trim()) {
      return res.status(400).json({
        error: "Model and message are required."
      });
    }

    return res.status(501).json({
      error: "AI provider connection is not configured yet."
    });
  } catch (error) {
    return res.status(500).json({
      error: "Internal server error."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mini Mind AI server running on port ${PORT}`);
});
