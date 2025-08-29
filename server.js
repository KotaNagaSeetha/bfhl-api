const express = require("express");
const bfhl = require("./api/bfhl");

const app = express();
app.use(express.json());

app.post("/bfhl", (req, res) => bfhl(req, res));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/bfhl`));
