const express = require("express");
const path = require("path");

const app = express();

// Serve all static files (CSS, JS, fonts, images, etc.)
app.use(express.static(__dirname));

// Route for homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});