const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://root:Root12345@cluster0.0ki0oat.mongodb.net/?appName=Cluster0"
)
.then(() => {
  console.log("CONNECTED SUCCESSFULLY ✅");
  process.exit();
})
.catch((err) => {
  console.log(err);
  process.exit();
});