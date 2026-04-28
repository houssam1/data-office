// Galerie de projets filtrable par tags avec modale de détail
import { useState } from 'react';
import { projects, availableTags } from '../../data/mockData';
import { X, Calendar, Users, Zap, ChevronRight } from 'lucide-react';
import './ProjectGallery.css';

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Fermer">
          <X size={20} />
        </button>
        <div className="modal__header">
          <span className={`modal__status modal__status--${project.status === 'Terminé' ? 'done' : 'progress'}`}>
            {project.status}
          </span>
          <h2 className="modal__title">{project.title}</h2>
        </div>
        <div className="modal__body">
          <p className="modal__description">{project.longDescription}</p>
          <div className="modal__meta">
            <div className="modal__meta-item">
              <Calendar size={16} />
              <span>{project.date}</span>
            </div>
            <div className="modal__meta-item">
              <Users size={16} />
              <span>{project.team}</span>
            </div>
            <div className="modal__meta-item">
              <Zap size={16} />
              <span>{project.impact}</span>
            </div>
          </div>
          <div className="modal__tags">
            {project.tags.map(tag => (
              <span key={tag} className="modal__tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectGallery() {
  const [activeTag, setActiveTag] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeTag === 'Tous'
    ? projects
    : projects.filter(p => p.tags.includes(activeTag));

  return (
    <section id="projets" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Nos Projets</h2>
        <p className="section-subtitle">Découvrez les initiatives portées par le Data Office</p>

        {/* Filtres par tags */}
        <div className="tag-filters">
          {availableTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter ${activeTag === tag ? 'tag-filter--active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
              {tag !== 'Tous' && (
                <span className="tag-filter__count">
                  {projects.filter(p => p.tags.includes(tag)).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Grille de projets */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card__header">
                <span className={`project-card__status project-card__status--${project.status === 'Terminé' ? 'done' : 'progress'}`}>
                  {project.status}
                </span>
                <div className="project-card__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
              <div className="project-card__footer">
                <span className="project-card__team">{project.team}</span>
                <ChevronRight size={16} className="project-card__arrow" />
              </div>
            </div>
          ))}
        </div>

        {/* Modale de détail */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
