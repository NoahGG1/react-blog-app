import { Link } from 'react-router-dom';
import {useAuth} from '../LogIn/Auth';

function Navbar(){
    const {user, logout} = useAuth();
    return(
        <nav className= "navbar">
            <Link to="/" className="logo">My Blog</Link>
            <div className="nav-links">
                <Link to="/" className= "nav-link">Home</Link>
                <Link to="/blog" className="nav-link">Blog</Link>
                <Link to="/contact" className= "nav-link">Contact</Link>
                {user ? (
                    <button onClick={logout} className="logout-btn">Logout {user.username}</button>
                ) : (
                    <Link to='/login' className='nav-link'>Login</Link>
                )}
            </div>
        </nav>
    )
}

export default Navbar;