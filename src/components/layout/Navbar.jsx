import { Link } from 'react-router-dom';
import {posts} from '../../data/blogData';

function Navbar(){
    return(
        <nav className= "navbar">
            <Link to="/" className="logo">My Blog</Link>
            <div className="nav-links">
                <Link to="/" className= "nav-link">Home</Link>
                <div className="dropdown">
                    <span className="nav-link">Posts</span>
                    <div className="dropdown-content">
                        {posts.map(post => (
                            <Link key={post.id} to={`/post/${post.id}`} className="dropdown-link">
                                {post.title}
                            </Link>
                        ))}
                    </div>
                </div>
                <Link to="/contact" className= "nav-link">Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar;