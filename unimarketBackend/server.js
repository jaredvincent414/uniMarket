const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const testRoutes = require("./routes/testRoutes");


dotenv.config(); // loads environment variables from .env file

const app = express();

app.use(express.json())
app.use(cors())


app.use("/api/test", testRoutes);

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



