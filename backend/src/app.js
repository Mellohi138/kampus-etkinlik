import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN
}));
app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({
        status: "ok",
        time: new Date().toISOString(),
        student: "2416501046"
    });
});

app.use("/events", eventRoutes);
app.use("/auth", authRoutes);

app.use((_req, res) => {
    res.status(404).json({
        error: { message: "Route not found" }
    });
});

app.use((err, _req, res, _next) => {
    console.error(err.message);

    res.status(500).json({
        error: { message: "Server error" }
    });
});

export default app;