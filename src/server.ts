
import express from "express";
import http from "node:http";
import { createTerminus } from "@godaddy/terminus";

const app = express();

const PORT: number = Number(process.env.PORT) || 3000;

// Normal application endpoint
app.get("/", (req, res) => {
    res.send("Hello World! Welcome to Docker v2.");
});

// Create an HTTP server using Express
const server = http.createServer(app);

// Configure Terminus
createTerminus(server, {
    healthChecks: {
        "/health": async () => {
            console.log("Health check requested");
        }
    }
});

// Start the server
server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

// // Startup check
// app.get("/startup", (req: Request, res: Response) => {
//     res.status(200).json({
//         status: "started",
//         message: "Application startup completed"
//     });
// });

// // Liveness check
// app.get("/live", (req: Request, res: Response) => {
//     res.status(200).json({
//         status: "alive",
//         message: "Application process is running"
//     });
// });

// // Readiness check
// app.get("/ready", (req: Request, res: Response) => {
//     res.status(200).json({
//         status: "ready",
//         message: "Application is ready"
//     });
// });

// const STARTUP_DELAY = 30_000; // 30 seconds

// console.log("Application is initializing...");

// setTimeout(() => {
//     app.listen(PORT, "0.0.0.0", () => {
//         console.log(`Server running on port ${PORT}`);
//     });
// }, STARTUP_DELAY);