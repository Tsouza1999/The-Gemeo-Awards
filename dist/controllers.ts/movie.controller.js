"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.popularMovies = popularMovies;

const tmdb_service_1 = require("../services/tmdb.service");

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
