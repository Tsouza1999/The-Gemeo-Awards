// import app from "./app";

// const PORT = process.env.PORT || 3333;

// app.listen(PORT, () => {
//   console.log(`🔥 Backend rodando em http://localhost:${PORT}`);
// });
import "dotenv/config";
import express from "express";
import movieRoutes from "./routes/movie.routes";

const app = express();

app.use(express.json());
app.use("/movies", movieRoutes);

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`🔥 Backend rodando em http://localhost:${port}`);
});
console.log("TMDB KEY 👉", process.env.TMDB_API_KEY);

