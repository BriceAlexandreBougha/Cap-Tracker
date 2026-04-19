require('dotenv').config();
require("./jobs/refreshTokenCleanup.job");
const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});