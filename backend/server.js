const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path")

const AuthRoutes = require("./src/routes/AuthRoutes.js");
const MovieRoutes = require("./src/routes/MovieRoutes.js");
const TvRoutes = require("./src/routes/TvRoutes.js");
const SearchRoutes = require("./src/routes/SearchRoutes.js");

const { connectDB } = require("./src/config/db.js");
const { protectRoute } = require("./src/middleware/protectRoute.js");
const { ENVI_VARS } = require("./src/config/enviVar.js");

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/movie", protectRoute, MovieRoutes);
app.use("/api/v1/tv", protectRoute, TvRoutes);
app.use("/api/v1/search", protectRoute, SearchRoutes);

//deployment kosam in the backend
// if(ENVI_VARS.NODE_ENV === "production"){
//   app.use(express.static(path.join(__dirname, "/frontend/dist")))

//   app.get("*", (req, res) => {
//     res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
//   })
// }

app.get("/", (req, res) => {
  res.send("server is ready at localhost 8080");
});

app.listen(PORT, () => {
  console.log("server started at 8080"), connectDB();
});
