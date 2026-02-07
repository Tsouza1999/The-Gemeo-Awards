"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const movie_routes_1 = __importDefault(require("./routes/movie.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/movies", movie_routes_1.default);
app.get("/", (req, res) => {
    res.send("🚀 Vencemos o teste da API de filmes!");
});
exports.default = app;
