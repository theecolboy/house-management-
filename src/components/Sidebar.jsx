import { Link } from 'react-router-dom'
import { FaProjectDiagram, FaTasks, FaUsers, FaHome } from 'react-icons/fa'

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>ProjectPro</h2>

      <Link to="/">
        <FaHome /> Dashboard
      </Link>

      <Link to="/projects">
        <FaProjectDiagram /> Projects
      </Link>

      <Link to="/tasks">
        <FaTasks /> Tasks
      </Link>

      <Link to="/teams">
        <FaUsers /> Teams
      </Link>
    </div>
  )
}

export default Sidebar