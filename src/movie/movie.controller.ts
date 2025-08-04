import { Controller, Get ,Param} from '@nestjs/common';
import { MovieService } from './movie.service';

@Controller('movie')
export class MovieController {

    constructor(private readonly movieService: MovieService) {}
    @Get()
    getAllMovies() {
      return this.movieService.fetchAllMovies();
    }

    @Get(':relaseYear')
    getMovieById(@Param('relaseYear') relaseYear: number) {
      return this.movieService.fetchMovieById(relaseYear);
    }



}
