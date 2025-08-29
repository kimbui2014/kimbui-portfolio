import express from "express";

const app = express();

// Test route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend API 🚀" });
});

// Future: AI background remover route
// app.post("/api/remove-bg", uploadImageMiddleware, backgroundRemover);

// Use env var PORT if set, otherwise default to 5001
const port = process.env.PORT || 5001;
app.listen(port, () => console.log(`Backend running on port ${port}`));
