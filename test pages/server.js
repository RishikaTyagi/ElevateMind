const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // Serve frontend files

const PORT = process.env.PORT || 5000;
const HF_API_URL = "https://api-inference.huggingface.co/models/kritikaAi/results";
const HF_API_TOKEN = process.env.HF_API_TOKEN;

app.post("/api/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      HF_API_URL,
      { inputs: userMessage },
      {
        headers: {
          Authorization: `Bearer ${HF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ reply: response.data.generated_text || "Sorry, I couldn't understand." });
  } catch (error) {
    res.status(500).json({ reply: "AI error. Try again later." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});





















// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 5000;
// const HF_API_URL = "https://api-inference.huggingface.co/models/kritikaAi/results"; 
// const HF_API_TOKEN = process.env.HF_API_TOKEN; // Your Hugging Face token (keep this secret)

// app.post("/api/chat", async (req, res) => {
//   const userMessage = req.body.message;

//   try {
//     const response = await axios.post(
//       HF_API_URL,
//       { inputs: userMessage },
//       {
//         headers: {
//           Authorization: `Bearer ${HF_API_TOKEN}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     res.json({ reply: response.data.generated_text || "Sorry, I couldn't understand." });
//   } catch (error) {
//     console.error("Error from HuggingFace:", error.response?.data || error.message);
//     res.status(500).json({ reply: "AI server error. Please try again later." });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
