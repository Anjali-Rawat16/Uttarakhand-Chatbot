
import mongoose from "mongoose";

const touristPlaceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String
    },
    bestTime: {
        type: String
    },
    language: {
        type: String,
        default: "English"
    }
});

const TouristPlace = mongoose.model(
    "TouristPlace",
    touristPlaceSchema
);

export default TouristPlace;
