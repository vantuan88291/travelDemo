const express = require("express");
const app = express();
const PORT = 3100;

// Simple GET API
app.get("/api/trip-list", (req, res) => {
    res.json({
        data: [
            {
                id: new Date().valueOf(),
                title: "Travel to vietnam",
                startDate: "2025-08-01",
                endDate: "2025-09-01",
                description: "A trip from vietnam",
                coverImage: "https://t4.ftcdn.net/jpg/02/80/82/81/360_F_280828158_ZZ2W8atYMHiSkLoDzxgDHNhdmXJ31jCR.jpg",
            },
            {
                id: new Date().valueOf(),
                title: "Travel to vietnam2",
                startDate: "2025-08-01",
                endDate: "2025-09-01",
                description: "A trip from vietnam",
                coverImage: "https://t4.ftcdn.net/jpg/02/80/82/81/360_F_280828158_ZZ2W8atYMHiSkLoDzxgDHNhdmXJ31jCR.jpg",
            },
            {
                id: new Date().valueOf(),
                title: "Travel to vietnam3",
                startDate: "2025-08-01",
                endDate: "2025-09-01",
                description: "A trip from vietnam",
                coverImage: "https://t4.ftcdn.net/jpg/02/80/82/81/360_F_280828158_ZZ2W8atYMHiSkLoDzxgDHNhdmXJ31jCR.jpg",
            },
            {
                id: new Date().valueOf(),
                title: "Travel to vietnam4",
                startDate: "2025-08-01",
                endDate: "2025-09-01",
                description: "A trip from vietnam",
                coverImage: "https://t4.ftcdn.net/jpg/02/80/82/81/360_F_280828158_ZZ2W8atYMHiSkLoDzxgDHNhdmXJ31jCR.jpg",
            },
            {
                id: new Date().valueOf(),
                title: "Travel to vietnam5",
                startDate: "2025-08-01",
                endDate: "2025-09-01",
                description: "A trip from vietnam",
                coverImage: "https://www.paradisevietnam.com/public/backend/uploads/where-to-stay-in-halong-bay/places-to-visit-in-halong-bay_(7).jpg",
            },
        ]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});
