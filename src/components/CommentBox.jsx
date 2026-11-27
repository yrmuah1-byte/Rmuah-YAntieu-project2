import {useState} from "react";
import {useAuth} from "../context/AuthContext";

function CommentBox({addComment}) {
    const {user} = useAuth();
    const [text, setText] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (text === "") {
            return;
        }
        addComment({name: user, text: text});
        setText("");
    }
    return (
        <form onSubmit={handleSubmit} className="comment-box">
            <textarea
            value={text}
            onChange={(e)=>setText(e.target.value)}
            placeholder="Write a comment..."
            />
            <button type="submit">Post Comment</button>
        </form>
    );
}

export default CommentBox;