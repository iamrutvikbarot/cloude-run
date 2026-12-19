const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to my AWS application");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

app.get("/users", (req, res) => {
    res.status(200).json([
        { id: 1, name: "John" },
        { id: 2, name: "David" }
    ]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});