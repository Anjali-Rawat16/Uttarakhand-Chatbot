
import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import mongoose from "mongoose";
import TouristPlace from "./models/TouristPlace.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/uttarakhand_tourism")
    .then(() => console.log("MongoDB connected successfully!"))
    .catch((error) => console.log("MongoDB error:", error.message));

// 2. Find a tourist destination in MongoDB
async function findPlace(message) {
    const text = message.toLowerCase();

    const aliases = {
        "Kedarnath": ["kedarnath", "केदारनाथ"],
        "Badrinath": ["badrinath", "बद्रीनाथ", "बदरीनाथ"],
        "Nainital": ["nainital", "नैनीताल"],
        "Mussoorie": ["mussoorie", "मसूरी"],
        "Rishikesh": ["rishikesh", "ऋषिकेश"]
    };

    console.log("Searching for:", text);

    for (const [name, words] of Object.entries(aliases)) {
        if (words.some(word => text.includes(word))) {
            console.log("Matched destination:", name);

            const place = await TouristPlace.findOne({ name });

            console.log("MongoDB result:", place);

            return place;
        }
    }

    console.log("No matching destination found");
    return null;
}

// 3. Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Uttarakhand Tourist Guide Backend is running!"
    });
});

// 4. Chatbot API
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                error: "Please enter a message"
            });
        }

        // Send message to Python ML service
        const mlResponse = await axios.post(
            "http://127.0.0.1:8000/predict",
            { text: message }
        );

        const intent = mlResponse.data.intent;
        const isHindi = /[\u0900-\u097F]/.test(message);

        let response = "";

        // Greeting
        if (intent === "greeting") {
            response = isHindi
                ? "नमस्ते! उत्तराखंड टूरिस्ट गाइड में आपका स्वागत है। आप किस जगह के बारे में जानना चाहते हैं?"
                : "Hello! Welcome to Uttarakhand Tourist Guide. Which destination would you like to explore?";
        }

        // Goodbye
        else if (intent === "goodbye") {
            response = isHindi
                ? "धन्यवाद! उत्तराखंड की यात्रा का आनंद लें। फिर मिलेंगे!"
                : "Thank you for visiting! Have a wonderful trip to Uttarakhand. Goodbye!";
        }

        // Destination information and best season
        else if (
            intent === "destination_info" ||
            intent === "best_season"
        ) {
            const place = await findPlace(message);

            if (place) {
                response = isHindi
                    ? `${place.name} (${place.location}) के बारे में: ${place.description} घूमने का अच्छा समय: ${place.bestTime}।`
                    : `${place.name} is located in ${place.location}. ${place.description} Best time to visit: ${place.bestTime}.`;
            } else {
                response = isHindi
                    ? "कृपया केदारनाथ, बद्रीनाथ, नैनीताल, मसूरी या ऋषिकेश में से किसी जगह का नाम बताएं।"
                    : "Please mention a destination such as Kedarnath, Badrinath, Nainital, Mussoorie or Rishikesh.";
            }
        }

        // Famous temples
        else if (intent === "temples") {
            response = isHindi
                ? "उत्तराखंड के प्रसिद्ध मंदिरों में केदारनाथ, बद्रीनाथ, गंगोत्री और यमुनोत्री शामिल हैं।"
                : "Famous temples in Uttarakhand include Kedarnath, Badrinath, Gangotri and Yamunotri.";
        }

        // Trekking
        else if (intent === "trekking") {
            response = isHindi
                ? "उत्तराखंड के लोकप्रिय ट्रेक में केदारकांठा, रूपकुंड और फूलों की घाटी शामिल हैं। मौसम और स्थानीय परिस्थितियों की जांच जरूर करें।"
                : "Popular treks in Uttarakhand include Kedarkantha, Roopkund and Valley of Flowers. Always check local weather and trail conditions.";
        }

        // Local food
        else if (intent === "food") {
            response = isHindi
                ? "उत्तराखंड के प्रसिद्ध व्यंजनों में काफुली, फाणु, चैंसू और बाल मिठाई शामिल हैं।"
                : "Popular Uttarakhand foods include Kafuli, Phaanu, Chainsoo and Bal Mithai.";
        }

        // Festivals
        else if (intent === "festivals") {
            response = isHindi
                ? "उत्तराखंड के प्रसिद्ध त्योहारों में हरेला, फूलदेई, घी संक्रांति और नंदा देवी मेला शामिल हैं।"
                : "Famous festivals of Uttarakhand include Harela, Phool Dei, Ghee Sankranti and Nanda Devi Fair.";
        }

        // Travel tips
        else if (intent === "travel_tips") {
            response = isHindi
                ? "पहाड़ों की यात्रा में गर्म कपड़े, आरामदायक जूते और जरूरी दवाइयां साथ रखें। मौसम और सड़क की स्थिति पहले जांचें।"
                : "For mountain travel, carry warm clothes, comfortable shoes and essential medicines. Check weather and road conditions before travelling.";
        }

        // Default response
        else {
            response = isHindi
                ? "माफ कीजिए, कृपया उत्तराखंड पर्यटन से जुड़ा सवाल पूछें।"
                : "Sorry, please ask me a question related to Uttarakhand tourism.";
        }

        // Send final chatbot response
        res.json({
            success: true,
            userMessage: message,
            predictedIntent: intent,
            confidence: mlResponse.data.confidence_score,
            response: response
        });

    } catch (error) {
        console.error("Chatbot error:", error.message);

        res.status(500).json({
            success: false,
            error: "Something went wrong. Check whether Flask and MongoDB are running."
        });
    }
});

// 5. Start backend server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});
