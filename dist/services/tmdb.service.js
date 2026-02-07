"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPopularMovies = getPopularMovies;
exports.searchMovies = searchMovies;
exports.getMovieById = getMovieById;
const axios_1 = __importDefault(require("axios"));
const tmdbApi = axios_1.default.create({
    baseURL: process.env.TMDB_BASE_URL, // ✅ URL da API
    params: {
        api_key: process.env.TMDB_API_KEY, // ✅ chave
        language: "pt-BR"
    }
});
async function getPopularMovies() {
    const response = await tmdbApi.get("/movie/popular");
    return response.data;
}
async function searchMovies(query) {
    const response = await tmdbApi.get("/search/movie", {
        params: { query }
    });
    return response.data;
}
async function getMovieById(id) {
    const response = await tmdbApi.get(`/movie/${id}`);
    return response.data;
}
