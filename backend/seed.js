
import mongoose from "mongoose";
import TouristPlace from "./models/TouristPlace.js";

const places = [
    {
        name: "Kedarnath",
        location: "Rudraprayag",
        description: "Kedarnath is a famous Hindu pilgrimage site in the Garhwal Himalayas. It is home to the ancient Kedarnath Temple dedicated to Lord Shiva.",
        category: "Religious",
        bestTime: "May to June and September to October"
    },
    {
        name: "Badrinath",
        location: "Chamoli",
        description: "Badrinath is an important Hindu pilgrimage destination situated along the Alaknanda River. The temple is dedicated to Lord Vishnu.",
        category: "Religious",
        bestTime: "May to June and September to October"
    },
    {
        name: "Nainital",
        location: "Nainital",
        description: "Nainital is a beautiful hill station famous for Naini Lake, boating and scenic mountain views.",
        category: "Hill Station",
        bestTime: "March to June and September to November"
    },
    {
        name: "Mussoorie",
        location: "Dehradun",
        description: "Mussoorie is known as the Queen of Hills. It is famous for mountain views, Kempty Falls and Mall Road.",
        category: "Hill Station",
        bestTime: "March to June and September to November"
    },
    {
        name: "Rishikesh",
        location: "Dehradun",
        description: "Rishikesh is a spiritual and adventure destination on the banks of the Ganga River. It is famous for yoga and river rafting.",
        category: "Adventure and Spiritual",
        bestTime: "September to November and February to May"
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/uttarakhand_tourism"
        );

        for (const place of places) {
            await TouristPlace.findOneAndUpdate(
                { name: place.name },
                place,
                { upsert: true, new: true }
            );
        }

        console.log("Tourist places added successfully!");
        console.log("Total places:", places.length);

    } catch (error) {
        console.error("Database error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();
