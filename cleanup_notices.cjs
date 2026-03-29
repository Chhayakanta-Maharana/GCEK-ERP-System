const mongoose = require('mongoose');
const Notice = require('./backend/models/Notice');
const dotenv = require('dotenv');

dotenv.config();

const cleanup = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for cleanup...");

        // Find notices where sender is "null" or invalid
        const corruptedNotices = await Notice.find({
            $or: [
                { sender: "null" },
                { sender: null }
            ]
        });

        console.log(`Found ${corruptedNotices.length} corrupted notices.`);

        if (corruptedNotices.length > 0) {
            const result = await Notice.deleteMany({
                $or: [
                    { sender: "null" },
                    { sender: null }
                ]
            });
            console.log(`Deleted ${result.deletedCount} corrupted notices.`);
        }

        console.log("Cleanup complete.");
        process.exit(0);
    } catch (error) {
        console.error("Cleanup failed:", error);
        process.exit(1);
    }
};

cleanup();
