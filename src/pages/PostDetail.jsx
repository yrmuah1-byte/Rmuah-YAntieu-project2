import {useState} from "react";
import {useParams, Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import posts from "../data/posts";
import CommentBox from "../components/CommentBox"

function PostDetail() {
    const {id}= useParams();
    const {user}=useAuth();
    const [comments, setComments] = useState([]);
    const post = posts.find((p)=> p.id == id);

    function addComment(newComment) {
        setComments([...comments, newComment]);
    }
    return (
        <div className="container">
            <Link to="/blog">Back</Link>
            <h1>{post.title}</h1>
            <p>By {post.author}</p>
            <p>{post.content}</p>

            <h3>Comments</h3>
            {comments.map((c, index)=>(
                <p key={index}><b>{c.name}:</b> {c.text}</p>
            ))}
            {user ? (
            <CommentBox addComment={addComment} />
            ) : (
                <p className="error">You need to <Link to="/login">login</Link> to comment.</p>
                )}
        </div>
    );
}

export default PostDetail;