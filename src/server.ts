
import http from "node:http";
import { createTerminus } from "@godaddy/terminus";
import app from "./app.js";

const PORT: number = Number(process.env.PORT) || 3000;

// Create an HTTP server using the Express app
const server = http.createServer(app);

// Configure Terminus health check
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
