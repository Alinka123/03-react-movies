import type { Movie } from "@/types/movie";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useId } from "react";
import { useEffect } from "react";

import styles from "./MovieModal.module.css";

type MovieModalProps = {
  movie: Movie;
  onClose: () => void;
};

export function MovieModal({ movie, onClose }: MovieModalProps) {
  const titleId = useId();

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div onClick={handleBackdropClick} className={styles.backdrop}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          onClick={onClose}
          type="button"
          className={styles.closeButton}
          aria-label="Close"
        >
          <X size={20} />
        </button>
        {movie.backdrop_path !== null ? (
          <img
            className={styles.image}
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
          />
        ) : null}

        <div className={styles.content}>
          <h2 id={titleId} className={styles.title}>
            {movie.title}
          </h2>
          <p className={styles.overview}>{movie.overview}</p>
          <p>
            <strong>Release Date:</strong>
            {movie.release_date}
          </p>
          <p>
            <strong>Rating:</strong> {movie.vote_average.toFixed(1)}/10
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
