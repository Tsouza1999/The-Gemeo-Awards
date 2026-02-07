import axios from "axios";

const tmdbApi = axios.create({
  baseURL: process.env.TMDB_BASE_URL, // ✅ URL da API
  params: {
    api_key: process.env.TMDB_API_KEY, // ✅ chave
    language: "pt-BR"
  }
});

export async function getPopularMovies() {
  const response = await tmdbApi.get("/movie/popular");
  return response.data;
}

export async function searchMovies(query: string) {
  const response = await tmdbApi.get("/search/movie", {
    params: { query }
  });
  return response.data;
}

export async function getMovieById(id: string) {
  const response = await tmdbApi.get(`/movie/${id}`);
  return response.data;
}
