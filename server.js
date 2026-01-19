const express = require("express");
const facilitiesRouter = require("./routes/facilities");

const app = express();
const PORT = 3000;

// Basic middleware
app.use(express.json());

// API versioning
app.use("/api/v1/facilities", facilitiesRouter);

app.listen(PORT, () => {
    console.log(`Civic Data API running on port ${PORT}`);
});
