const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json()); // MUST

mongoose.connect(
  "mongodb+srv://priyaprogrammer22_db_user:ZNf9h21yzN33TATQ@locationdb.1ltnwgf.mongodb.net/locationDB?retryWrites=true&w=majority"
)
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch(err => console.log("❌ Mongo Error", err));

app.use("/api", require("./routes/locationRoutes"));

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
