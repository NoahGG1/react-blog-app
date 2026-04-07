function Header() {
    return (
        <header className = "header">
            <div className = "logo">
                <h1>My Blog</h1>
            </div>
            <nav className = "navbar">
                <ul className = "navlist">
                    <li><Link to ="/" className = "nav-link">Home</Link></li>
                    <li><Link to ="/contact" className = "nav-link">Contact</Link></li>
                </ul>
            </nav>
        </header>
    )
}
export default Header