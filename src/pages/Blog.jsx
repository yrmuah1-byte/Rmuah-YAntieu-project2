import {Link} from "react-router-dom";
import posts from "../data/posts";
function Blog() {
    return (
        <div className="container">
            <h1>Blog Posts</h1>
            {posts.map((post)=> (
                <div className="post-card" key={post.id}>
                    <h3>{post.title}</h3>
                    <p>By {post.author}</p>
                    <Link to={"/blog/"+post.id}>Read more</Link>
        </div>
            ))}
            </div>
    );
}

export default Blog;