import { Router } from "express";
import { popularMovies, searchMoviesController } 
from "../controllers/movie.controller";
import { getMovieByIdController } from "../controllers/movie.controller";


const router = Router();

router.get("/popular", popularMovies);
router.get("/search", searchMoviesController);
router.get("/:id", getMovieByIdController);
export default router;
