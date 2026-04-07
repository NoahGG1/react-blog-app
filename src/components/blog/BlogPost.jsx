
import CommentBox from "./CommentBox";

function BlogPost({post, comments}) {
    return(
        <article className = "blog-post">
            <h2>{post.title}</h2>
            <div>{post.author}</div>
            <div>{post.date}</div>
            <p>{post.content}</p>
            <CommentBox postComments={comments}/>
        </article>
    )
}
export default BlogPost