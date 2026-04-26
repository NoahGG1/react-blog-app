import {Link} from 'react-router-dom';
import {useAuth} from '../LogIn/Auth';

function HomePage() {
    const {user} = useAuth();

    return (
        <div className="homepage">
            <h1>Welcome to My Blog</h1>
            <p>On this site you will discover amazing stories, ideas, and creative comments from users around the globe.</p>    
            <p>Join now and tell the world how you really feel!</p>
            <div className="buttons">
            {user ? (
                <Link to="/blog" className="btn">Discover Blogs</Link>
            ) : (
                <>
                <Link to="/login" className="btn">Login </Link>
                <Link to="/blog" className="btn"> Explore Blog</Link>
                </>
            )}
            </div>
        </div>
    );
}

export default HomePage;