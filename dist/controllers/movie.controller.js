"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchMoviesController = searchMoviesController;
exports.popularMovies = popularMovies;
exports.getMovieByIdController = getMovieByIdController;
const tmdb_service_1 = require("../services/tmdb.service");
async function searchMoviesController(req, res) {
    try {
        const { query } = req.query;
        if (!query || typeof query !== "string") {
            return res.status(400).json({
                message: "Parâmetro 'query' é obrigatório"
            });
        }
        const movies = await (0, tmdb_service_1.searchMovies)(query);
        return res.json(movies);
    }
    catch (error) {
        return res.status(500).json({
            message: "Erro ao buscar filmes"
        });
    }
}
async function popularMovies(req, res) {
    try {
        const movies = await (0, tmdb_service_1.getPopularMovies)();
        return res.json(movies);
    }
    catch (error) {
        return res.status(500).json({
            message: "Erro ao buscar filmes populares"
        });
    }
}
async function getMovieByIdController(req, res) {
    try {
        const { id } = req.params;
        if (typeof id !== "string") {
            return res.status(400).json({
                message: "ID do filme inválido"
            });
        }
        const movie = await (0, tmdb_service_1.getMovieById)(id);
        return res.json(movie);
    }
    catch (error) {
        console.error("ERRO REAL 👉", error.response?.data || error.message);
        return res.status(500).json({
            message: "Erro ao buscar filme"
        });
    }
}
