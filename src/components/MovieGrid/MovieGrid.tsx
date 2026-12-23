import styles from "./MovieGrid.module.css";
import type { Movie } from "@/types/movie";

type MovieGridProps = {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
};

export function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button
            type="button"
            onClick={() => onSelect(movie)}
            className={styles.card}
          >
            {movie.poster_path === null ? (
              <div className={styles.placeholder}>No poster</div>
            ) : (
              <img
                className={styles.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
              />
            )}

            <h2 className={styles.title}>{movie.title}</h2>
          </button>
        </li>
      ))}
    </ul>
  );
}
