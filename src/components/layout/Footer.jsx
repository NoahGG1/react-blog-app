function Footer() {
    const currentYear = new Date().getFullYear()
    return (
        <footer className = "footer">
            <div className = "footer-content">
                <p>&copy; {currentYear} My Blog. All Rights Reserved</p>
            </div>
        </footer>
    )
}
export default Footer