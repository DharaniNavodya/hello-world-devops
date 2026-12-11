
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("GET /", () => {
    it("should return the Hello World message", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);

        expect(response.text).toBe(
            "Hello World! Welcome to Docker v3. CI/CD works!"
        );
    });

    it("should return a text response", async () => {
        const response = await request(app).get("/");

        expect(response.headers["content-type"]).toContain("text/html");
    });
});



describe("GET /unknown", () => {
    it("should return a custom 404 response", async () => {
        const response = await request(app).get("/unknown");

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            status: "error",
            message: "Endpoint not found"
        });
    });
});

