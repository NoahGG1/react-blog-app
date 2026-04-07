import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import axios from 'axios';

function BlogPostPage(){
    const [posts, setPosts] = useState([]); //fetch list of posts
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(response => setPosts(response.data))
        .catch(error => console.error('Error fetching posts:', error));
    }, []);
    
    return(
        <div className= "blog-post-page">
            <h1>All Blog Posts</h1>
            {posts.map(post => ( 
                <div key = {post.id} className='post-card'>
                    <h2>{post.title}</h2>
                    <p>{post.body.substring(0, 150)}...</p>
                    <Link to ={`/post/${post.id}`}>Read More</Link>
                </div>
            ))}
        </div>
    )
}

export default BlogPostPage;