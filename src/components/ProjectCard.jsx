function ProjectCard({ title, status, progress }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>Status: {status}</p>

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <span>{progress}% Complete</span>
    </div>
  )
}

export default ProjectCard