"use strict";
// import app from "./app";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const PORT = process.env.PORT || 3333;
// app.listen(PORT, () => {
//   console.log(`🔥 Backend rodando em http://localhost:${PORT}`);
// });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const movie_routes_1 = __importDefault(require("./routes/movie.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/movies", movie_routes_1.default);
const port = process.env.PORT || 3333;
app.listen(port, () => {
    console.log(`🔥 Backend rodando em http://localhost:${port}`);
});
console.log("TMDB KEY 👉", process.env.TMDB_API_KEY);
