import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function Login() {
    const {user, login, logout} = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (username === "" || password === "") {
            setError("Items cannot be blank");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters long");
            return;
        }
        const success = login(username, password);
        if (success) {
            navigate("/blog");
        } else {
            setError("Wrong username or password");
        }
    }


if (user) {
    return (
        <div className="login-box">
            <h2>You are logged in as {user}</h2>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

return (
    <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <label>Username</label>
            <input 
            type="text"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            />
            <label>Password</label>
            <input
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            />
            {error && <p className="error">{error}</p>}
            <button type="submit">Login</button>
        </form>
        <p className="hint">Username: TungTungSahur | Password: ITIS3135</p>
    </div>
);
}
export default Login;