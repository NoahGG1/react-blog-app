import{useParams, Link} from 'react-router-dom';
import{useEffect, useState} from 'react';
import CommentBox from './CommentForm';
import CommentList from './CommentList';
import axios from 'axios';

function IndividualPostPage(){
    const {id} = useParams();
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const [comments, setComments] = useState([]);

    useEffect(() => {                                                   
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)  
        .then(response => {
        const postData = response.data              //Dynamically fetch individual blog posts
        setPost(postData);                                              
        return axios.get(`https://jsonplaceholder.typicode.com/users/${postData.userId}`); //Dynamically fetch user
    })
    .then(response => {        
        setUser(response.data);
        return axios.get(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);  
    })                                  //Dynamically fetcg blog post comments
    .then(response => {
        setComments(response.data);
    })  
    .catch(error => console.error('Error fetching data: ', error));

}, [id]);

    const addComment = (newComment) => {
        setComments(prev => [newComment, ...prev]);
    };
   
    if(!post){
        return(
            <div className= "error-page">
                <h2>Post Not Found</h2>
                <Link to="/">Back Home</Link>
            </div>
        );
    }

    return (
        <div className= "individual-post-page">
            <Link to = "/" className= "back-link">Back to all posts</Link>
            <h1>{post.title}</h1>
            <div className= "post-meta">
                <span>By {user ? user.name : 'Unknown author'}</span>
                <span>Email {user ? user.email : 'No email'}</span>
            </div>
            <div className= "post-content">
                <p>{post.body}</p>
            </div>
            <CommentList comments={comments}/>
            <CommentBox postComments={comments} onCommentAdded={addComment}/>
        </div>
    );
}

export default IndividualPostPage;