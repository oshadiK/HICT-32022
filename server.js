const express = require("express");
const mockData = require("./data");

console.log("Loaded data:", mockData);

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello! My Node.js server is running!");
});

app.get("/api/users", (req, res) => {
    console.log("Sending:", mockData);
    res.json(mockData);
});

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});