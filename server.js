import express from "express";
import { supabase } from "./supabaseClient.js";

console.log("🚀 Starting HeartEase server...");

const app = express();
app.use(express.json());

app.post("/alert", async (req, res) => {
  const { device_id, latitude, longitude } = req.body;

  try {
    const { data, error } = await supabase
      .from("alerts")
      .insert([
        {
          device_id,
          latitude,
          longitude,
          timestamp: new Date().toISOString(),
        },
      ]);

    if (error) {
      console.error("❌ Error inserting alert:", error);
      return res.status(500).json({ error: error.message });
    }

    console.log("✅ New alert inserted:", data);
    res.status(200).json({ message: "Alert received", data });
  } catch (err) {
    console.error("❌ Unexpected server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
// Simple test route
app.get("/", (req, res) => {
  res.send("✅ HeartEase backend is running!");
});
 
app.listen(PORT, () => {
  console.log(`🚑 HeartEase Server running at http://localhost:${PORT}`);
});
