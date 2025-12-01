const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectToDB = require("./config/connect");
const path = require("path");

const app = express();

//////dotenv config/////////////////////
dotenv.config();
connectToDB();
const PORT = process.env.PORT || 8000;

/////////////////middlewares////////////////
app.use(express.json());
app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/////////////////routes/////////////////////
app.use("/api/user", require("./routes/commonRoutes"));
app.use("/api/user/seller", require("./routes/sellerRoutes"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
