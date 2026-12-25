
dotenv.config();
const app = require("routes/src/app");

app.listen(process.env.PORT, () => {
  console.log("Server is running");
});
