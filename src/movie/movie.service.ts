import { Injectable } from '@nestjs/common';
import { Movie } from './movieDataType';
@Injectable()
export class MovieService {
    fetchAllMovies(): Movie[] {
        return [
        {
            title: 'Inception',
            director: 'Christopher Nolan',
            releaseYear: 2010,
        },
        {
            title: 'The Matrix',
            director: 'The Wachowskis',
            releaseYear: 1999,
        },
        {
            title: 'Interstellar',
            director: 'Christopher Nolan',
            releaseYear: 2014,
        },
        ];
    }



    fetchMovieById(relaseYear: number): Movie |{message: string} {
        const movieResponse = [
            {
                title: 'Inception',
                director: 'Christopher Nolan',
                releaseYear: 2010,
            },
            {
                title: 'The Matrix',
                director: 'The Wachowskis',
                releaseYear: 1999,
            },
            {
                title: 'Interstellar',
                director: 'Christopher Nolan',
                releaseYear: 2014,
            },
            ].find((movie) => movie.releaseYear === relaseYear);




    return movieResponse|| {message: 'Movie not found'};
    }
}
