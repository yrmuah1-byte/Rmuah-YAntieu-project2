import {Link} from "react-router-dom";

function Home() {
    return (
        <div>
            <div className="hero">
                <h1>Welcome to xKeyScore</h1>
                <p>It is a blog site about email interception and monitoring applications. Read posts and share your thoughts in the comments!</p>
                <div className="hero-buttons">
                    <Link to="/login" className="button">Login</Link>
                    <Link to="/blog" className="button button-outline">Explore xKeyScore</Link>      
                </div>
            </div>
            <div className="features">
                <div className="feature">
                    <h3>Read</h3>
                    <p>Check out posts about Email Addresses, creating Email Address Queries, and more.</p>
                </div>
                <div className="feature">
                    <h3>Comment</h3>
                    <p>Log in to leave comments on posts.</p>
                </div>
                <div className="feature">
                <h3>Account</h3>
                <p>Stay logged in until you log out</p>
                </div>
            </div>
        <footer>© 2026 Y Antieu Rmuah </footer>
        </div>
    );
}

export default Home;