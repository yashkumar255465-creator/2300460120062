const express = require("express");
const cors = require("cors");
const logger = require("./logger");

const app = express();

app.use(cors());
app.use(express.json());

app.use(logger);

app.get("/notifications", (req, res) => {
    res.json([
        {
            id: 1,
            message: "Welcome"
        }
    ]);
});

const PORT = 5000;

app.listen(PORT, () => {
    process.stdout.write(
        `Backend running on port ${PORT}\n`
    );
});