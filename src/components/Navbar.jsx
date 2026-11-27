import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function Navbar () {
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <nav className="navbar">
            <Link to="/" className="logo">InkWell</Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/blog">Blog</Link>
                {user ? (
                    <>
                    <span>Hi, {user}</span>
                    <button onClick={handleLogout}>Logout</button>
                    </>
                    ) : (
                        <Link to="/login">Login</Link>
                    )}
            </div>
        </nav>
    );
}

export default Navbar;