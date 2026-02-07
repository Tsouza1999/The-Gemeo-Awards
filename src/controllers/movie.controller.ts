import { Request, Response } from "express";
import { searchMovies, getPopularMovies, getMovieById } from "../services/tmdb.service";

export async function searchMoviesController(req: Request, res: Response) {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        message: "Parâmetro 'query' é obrigatório"
      });
    }

    const movies = await searchMovies(query);
    return res.json(movies);

  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar filmes"
    });
  }
}

export async function popularMovies(req: Request, res: Response) {
  try {
    const movies = await getPopularMovies();
    return res.json(movies);

  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar filmes populares"
    });
  }
}
export async function getMovieByIdController(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        message: "ID do filme inválido"
      });
    }

    const movie = await getMovieById(id);
    return res.json(movie);

  } catch (error: any) {
     console.error("ERRO REAL 👉", error.response?.data || error.message);
    return res.status(500).json({
      message: "Erro ao buscar filme"
    });
  }
}
