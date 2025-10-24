import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
