import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import morgan from "morgan";
const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
function logger(req, res, next) {
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("IP:", req.ip);
  console.log("Time:", new Date().toLocaleString());

  next();
}

app.use(logger)

app.use(morgan("dev"));
app.get("/", (req, res) => {
  console.log(import.meta.url);
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
    console.log(req.body);
    res.send("Data received");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
