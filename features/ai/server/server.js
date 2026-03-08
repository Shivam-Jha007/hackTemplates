import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();





const app = express();
app.use(cors());   // allow cross origin
app.use(express.json());
console.log(process.env.GEMINI_API_KEY);

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


app.post("/api/ai", async (req, res) => {

  try {

    const prompt = req.body.prompt;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(prompt);

    const response = result.response.text();

    res.json({
      result: response
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      result: "Error generating response"
    });

  }

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});