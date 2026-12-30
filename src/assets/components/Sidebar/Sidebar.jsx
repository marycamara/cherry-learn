import { NavLink } from "react-router-dom";
import { LayoutDashboard, BookOpen, NotebookPen } from "lucide-react";
import "./Sidebar.css";

function SideBar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-icon">D</span>
        <h2>DevJournal</h2>
      </div>

      <nav>
        <p className="nav-heading">WORKSPACE</p>

        <NavLink to="/" className="nav-link">
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/journal" className="nav-link">
          <BookOpen size={18} />
          Learning Journal
        </NavLink>

        <NavLink to="/notes" className="nav-link">
          <NotebookPen size={18} />
          My Notes
        </NavLink>
      </nav>
    </aside>
  );
}

export default SideBar;
