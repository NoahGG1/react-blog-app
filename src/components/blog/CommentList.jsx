function CommentList({ comments }) {
    if(comments.length === 0){
        return(
            <div className="no-comments">
                <p>No comments yet. Be the first to comment!</p>
            </div>
        );
    }
    return(
        <div className="comments-list">
            <h3>Comments ({comments.length})</h3>
            {comments.map(comment => (
                <div key={comment.id} className="comment">
                    <div className="comment-header">
                        <strong>{comment.name}</strong>
                    </div>
                    <p>{comment.body}</p>
                    </div>
            ))}
        </div>
    );
}
export default CommentList;