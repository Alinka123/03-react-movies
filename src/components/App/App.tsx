import { SearchBar } from "@/components/SearchBar/SearchBar";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import type { Movie } from "@/types/movie";
import { fetchMovies } from "@/services/movieService";
import { MovieModal } from "@/components/MovieModal/MovieModal";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { useState } from "react";
import { Toaster, toast } from "sonner";
import styles from "./App.module.css";

export function App() {
  const [movies, setMovie] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string) => {
    setMovie([]);
    setIsError(false);
    setIsLoading(true);
    try {
      const data = await fetchMovies(query);
      if (data.length === 0) {
        toast.error("No movies found for your request.");
      }
      setMovie(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };
  const selectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => setSelectedMovie(null);

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        )}
      </main>
      {selectedMovie !== null && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      <Toaster />
    </div>
  );
}
