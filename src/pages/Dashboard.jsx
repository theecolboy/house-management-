import ProjectCard from '../components/ProjectCard'

function Dashboard() {
  return (
    <div>
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-box">
          <h3>12</h3>
          <p>Total Projects</p>
        </div>

        <div className="stat-box">
          <h3>34</h3>
          <p>Tasks</p>
        </div>

        <div className="stat-box">
          <h3>8</h3>
          <p>Teams</p>
        </div>
      </div>

      <div className="project-grid">
        <ProjectCard
          title="Website Redesign"
          status="In Progress"
          progress={70}
        />

        <ProjectCard
          title="Mobile App"
          status="Pending"
          progress={40}
        />

        <ProjectCard
          title="CRM System"
          status="Completed"
          progress={100}
        />
      </div>
    </div>
  )
}

export default Dashboard