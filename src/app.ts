import express from "express";
import dotenv from "dotenv";
import movieRoutes from "./routes/movie.routes";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/movies", movieRoutes);
app.get("/", (req, res) => {
  res.send("🚀 Vencemos o teste da API de filmes!");
});


export default app;
