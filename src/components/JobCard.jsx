import { useState } from "react";
import { Link } from "./Link";
import styles from "./JobCard.module.css";
import { useFavoritesStore } from "../store/favoritesStore";
import { useAuthStore } from "../store/authStore";

function JobCardFavoriteButton({ jobId }) {
  const { isLoggedIn } = useAuthStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  return (
    <button disabled={!isLoggedIn} onClick={() => toggleFavorite(jobId)}>
      {isFavorite(jobId) ? "❤️" : "🤍"}
    </button>
  );
}

function JobCardApplyButton({ jobId }) {
  const { isLoggedIn } = useAuthStore();
  const [isApplied, setIsApplied] = useState(false);

  const handleApplyClick = () => {
    setIsApplied(true);
  };
  const buttonClasses = isApplied
    ? "button-apply-job is-applied"
    : "button-apply-job";
  const buttonText = isApplied ? "Aplicado" : "Aplicar";
  return (
    <button
      disabled={!isLoggedIn}
      className={buttonClasses}
      onClick={handleApplyClick}
    >
      {buttonText}
    </button>
  );
}

export function JobCard({ job }) {
  return (
    <article
      className="job-listing-card"
      data-modalidad={job.data.modalidad}
      data-nivel={job.data.nivel}
      data-technology={job.data.technology}
    >
      <div>
        <h3>
          <Link className={styles.jobTitle} to={`/detail/${job.id}`}>
            {job.titulo}
          </Link>
        </h3>
        <small>
          {job.empresa} | {job.ubicacion}
        </small>
        <p>{job.descripcion}</p>
      </div>
      <Link className={styles.jobDetails} to={`/detail/${job.id}`}>
        Ver detalle
      </Link>
      <JobCardApplyButton jobId={job.id} />
      <JobCardFavoriteButton jobId={job.id} />
    </article>
  );
}
