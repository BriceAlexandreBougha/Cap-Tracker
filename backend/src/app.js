const express = require("express");
const app = express();

app.use(express.json());

// routes
app.use("/api/users", require("./routes/users.routes"));

// profile
app.use("/api/profile", require("./routes/profile.routes"));

// auth
app.use("/api/auth", require("./routes/auth.routes"));

module.exports = app;