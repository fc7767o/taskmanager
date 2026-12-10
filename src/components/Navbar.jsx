import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="nav-logo">TASKMANAGER</h2>
            <div className="nav-links">
                <Link to="/">Главная</Link>
                <Link to="/favorites">Избранное</Link>
                <Link to="/hidden">Скрытые</Link>
                <Link to="/stats">Статистика</Link>
            </div>
        </nav>
    );
}

export default Navbar;