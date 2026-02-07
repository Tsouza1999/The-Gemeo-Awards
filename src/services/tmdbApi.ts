// src/services/tmdbApi.ts
import axios from "axios";

// Verifica se a variável de ambiente existe
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";

if (!TMDB_API_KEY) {
  throw new Error(
    "❌ A chave TMDB_API_KEY não está definida. Verifique seu arquivo .env"
  );
}

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: "pt-BR"
  }
});

// Função para tratar erros da API
function handleApiError(error: any) {
  if (error.response) {
    console.error("ERRO REAL 👉", error.response.data);
  } else {
    console.error("ERRO NA REQUISIÇÃO 👉", error.message);
  }
  throw error;
}

// ✅ Buscar filmes populares
export async function getPopularMovies() {
  try {
    const response = await tmdbApi.get("/movie/popular");
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// ✅ Buscar filmes por pesquisa
export async function searchMovies(query: string) {
  if (!query) throw new Error("O parâmetro 'query' é obrigatório.");

  try {
    const response = await tmdbApi.get("/search/movie", {
      params: { query }
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// ✅ Buscar filme por ID
export async function getMovieById(id: string) {
  if (!id) throw new Error("O parâmetro 'id' é obrigatório.");

  try {
    const response = await tmdbApi.get(`/movie/${id}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}
