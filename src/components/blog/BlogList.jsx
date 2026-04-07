import BlogPost from "./BlogPost";

function BlogList({posts, comments}){
    return(
        <div className = "blog-list">
            {posts.map(post => {
                const postComments = comments.filter(c => c.postId === post.id)
                return (
                    <BlogPost key = {post.id} post = {post} comments = {postComments} />
                )
            })}
        </div>
    )
}
export default BlogList