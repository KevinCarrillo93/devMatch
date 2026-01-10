import styles from "./Detail.module.css";
import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import Spinner from "../components/Spinner.jsx";
import { Link } from "../components/Link.jsx";
import snarkdown from "snarkdown";
import { useAuthStore } from "../store/authStore.jsx";
import { useFavoritesStore } from "../store/favoritesStore.jsx";

function JobCardFavoriteButton({ jobId }) {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  return (
    <button onClick={() => toggleFavorite(jobId)}>
      {isFavorite(jobId) ? "❤️" : "🤍"}
    </button>
  );
}

function JobApplyButton({ jobId }) {
  const { isLoggedIn } = useAuthStore();
  return (
    <button onClick={() => navigateTo("/login")}>
      Iniciar sesión para aplicar
    </button>
  );
}

function JobSection({ title, content }) {
  const htmlContent = snarkdown(content);
  return (
    <section className={styles.detailDescription}>
      <h3>{title}</h3>
      <p dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </section>
  );
}

export default function JobDetail() {
  const { jobId } = useParams();
  const navigateTo = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    fetch(`https://jscamp-api.vercel.app/api/jobs/${jobId}`)
      .then((res) => {
        if (!res.ok) throw new Error("No se encontro el trabajo");
        return res.json();
      })
      .then((data) => {
        setJob(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [jobId]);

  if (loading) return <Spinner />;
  if (error || !job) {
    return (
      <>
        <h2>Lo siento, no se encontro el trabajo</h2>
        <button onClick={() => navigateTo("/search")}>
          Volver a la busqueda
        </button>
      </>
    );
  }

  return (
    <div>
      <small className={styles.breadcrumb}>
        <Link href="/search">Empleos / </Link>
        <span>{job.titulo}</span>
      </small>
      <main className={styles.detailMain}>
        <section className={styles.detailRole}>
          <div>
            <h2>{job.titulo}</h2>
            <small>
              {job.empresa} | {job.ubicacion}
            </small>
          </div>
          <JobApplyButton jobId={job.id} />
          <JobCardFavoriteButton jobId={job.id} />
        </section>
        <JobSection
          title="Descripción del puesto"
          content={job.content.description}
        />
        <JobSection
          title="Responsabilidades"
          content={job.content.responsibilities}
        />
        <JobSection title="Requisitos" content={job.content.requirements} />
        <JobSection title="Acerca de la empresa" content={job.content.about} />
      </main>
    </div>
  );
}
