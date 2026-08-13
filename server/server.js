const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const mealsRouter = require("./routes/meals");

app.use("/api/meals", mealsRouter);

// Test route
app.get("/api", (req, res) => {
    res.json({
        message: "FitStack API is running!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`FitStack API running on http://localhost:${PORT}`);
});