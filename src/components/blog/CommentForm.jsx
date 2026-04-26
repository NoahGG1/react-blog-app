import {useState} from 'react';
import axios from 'axios';
import {useAuth} from '../LogIn/Auth';

function CommentForm({postId, onCommentAdded}) {
    const {user} = useAuth();
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault()

        if(!comment.trim()){
            alert('Please fill out comment');
            return;
        }

        setSubmitting(true);
        const newComment = {
            name: user.username,
            body: comment,
            postId: postId,
        };

        axios.post(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, newComment)  //Add new comment
        .then(response => {
            onCommentAdded(response.data);
            setComment('');
        })
        .catch(error => {
            console.error('Error posting comment:', error);
            alert('Failed to post comment');
        })
        .finally(() => setSubmitting(false));
    }
    return (
        <div className='comment-form-container'>
            <h3>Leave a Comment</h3>
            <form onSubmit={handleSubmit} className='comment-form'>
               {/*<input type='text' placeholder='Your Name' value={name} onChange={(e) => setName(e.target.value)} required />*/}
                <textarea placeholder='Write a comment' value={comment} onChange={(e) => setComment(e.target.value)} required/>
                <button type='submit' disabled={submitting}>
                    {submitting ? 'Posting...' : 'Post Comment'}
                </button>
            </form>
        </div>
    )
}
export default CommentForm