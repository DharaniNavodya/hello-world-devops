
import express from "express";

const app = express();

// Normal application endpoint
app.get("/", (req, res) => {
    res.send("Hello World! Welcome to Docker v2.");
});

// Custom 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint not found"
    });
});

export default app;
