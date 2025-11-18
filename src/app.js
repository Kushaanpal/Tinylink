import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";


import { connectDB } from "./db.js";
import linksRoute from "./routes/links.route.js";
import redirectRoute from "./routes/redirect.route.js";
import healthRoute from "./routes/health.route.js";


dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


// serve public static frontend
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/code/:code", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "code.html"));
});

// API routes
app.use("/api/links", linksRoute);
app.use("/healthz", healthRoute);
// Redirect route must come after /api/ and /healthz to avoid catching those
app.use("/", redirectRoute);


const port = process.env.PORT || 5000;


const start = async () => {
await connectDB();
app.listen(port, () => console.log(`Server listening on ${port}`));
};


start();