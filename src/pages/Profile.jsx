import { useState } from "react";
import styles from "./Profile.module.css";

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    about: "",
    job: "",
    company: "",
    experience: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
      name: e.target.name.value.trim(),
      email: e.target.email.value.trim(),
      location: e.target.location.value.trim(),
      about: e.target.about.value.trim(),
      job: e.target.job.value.trim(),
      company: e.target.company.value.trim(),
      experience: e.target.experience.value.trim(),
    });
    console.log(formData);
    alert("Formulario enviado");
  };
  return (
    <div className={styles.profile}>
      <div>
        <div className={styles.profileHeader}>
          <img
            src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80"
            alt="image"
          />
          <div>
            <h4>Pedro Perez</h4>
            <small>Programador</small>
          </div>
        </div>
        <div className={styles.profileNav}>
          <div>
            <span>🏠</span>
            <span>Inicio</span>
          </div>
          <div>
            <span>🧔</span>
            <span>Mi perfil</span>
          </div>
          <div>
            <span>💼</span>
            <span>Mis candidaturas</span>
          </div>
          <div>
            <span>📋</span>
            <span>Ofertas guardadas</span>
          </div>
          <div>
            <span>⚙️</span>
            <span>Configuración</span>
          </div>
        </div>
      </div>
      <div className={styles.profileContent}>
        <div className={styles.profileContentHeader}>
          <h1>Mi perfil</h1>
          <small>Actualiza tu información personal y profesional</small>
        </div>
        <form onSubmit={handleSubmit} role="form">
          <h4>Información personal</h4>

          <div className={styles.formPair}>
            <div className={styles.formGroup}>
              <label>Nombre</label>
              <input type="text" name="name" />
            </div>

            <div className={styles.formGroup}>
              <label>Correo electrónico</label>
              <input type="email" name="email" />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Ubicación</label>
            <input type="text" name="location" />
          </div>

          <div className={styles.formGroup}>
            <label>Sobre mi</label>
            <textarea name="about" />
          </div>

          <hr />

          <h4>Experiencia</h4>

          <div className={styles.formPair}>
            <div className={styles.formGroup}>
              <label>Cargo</label>
              <input type="text" name="job" />
            </div>

            <div className={styles.formGroup}>
              <label>Empresa</label>
              <input type="text" name="company" />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Años de experiencia</label>
            <input type="number" name="experience" />
          </div>

          <hr />

          <h4>Habilidades</h4>
          <div className={styles.habilities}>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Python</span>
          </div>

          <hr />

          <div className={styles.fileUpload}>
            <input
              type="file"
              id="cvUpload"
              onChange={(e) => console.log(e.target.files)}
            />

            <label htmlFor="cvUpload" className={styles.uploadBox}>
              <div className={styles.uploadContent}>
                <svg
                  width="40"
                  height="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
                  <path d="M20 16v4H4v-4" />
                </svg>
                <strong>Sube tu CV</strong> o arrastra y suelta
                <span>PDF, DOC, DOCX (MAX. 5MB)</span>
              </div>
            </label>
          </div>

          <button className={styles.button} type="submit">
            Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}
