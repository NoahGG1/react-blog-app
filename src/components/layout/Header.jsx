import { useUsername } from "../LogIn/Auth"

function Header() {
    const username = useUsername();
    const (logout) = useAuth();
    return (
        <header className = "header">
            <div className = "logo">
                <h1>My Blog</h1>
            </div>
            <nav className = "navbar">
                <ul className = "navlist">
                    <li><Link to ="/" className = "nav-link">Home</Link></li>
                    <li><Link to ="/contact" className = "nav-link">Contact</Link></li>
                    <li><Link to ="/login" className = "nav-link">Login</Link>
                    {username ? <p onClick={logout}>Hi {username}, Lougout</p> : <Link to="/login">Login</Link>}
                    </li>
                </ul>
            </nav>
        </header>
    )
}
export default Header