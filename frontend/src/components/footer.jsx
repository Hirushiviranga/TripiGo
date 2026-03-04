import '../styles/footer.css';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';

const Footer = () => {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userRole = localStorage.getItem('userRole'); // Added to check role

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <h1 className="footer-logo">TripiGO.</h1>
                </div>

                {/* Only show these columns if the user is NOT an admin */}
                {userRole !== 'admin' && (
                    <>
                        <div className="footer-links">
                            <ul>
                                <li>
                                    <HashLink smooth to={token ? `/home/${userId}#about` : "/#about"}>
                                        About
                                    </HashLink>
                                </li>
                                <li>
                                    <HashLink smooth to={token ? `/home/${userId}#contact` : "/#contact"}>
                                        Contact
                                    </HashLink>
                                </li>
                                {!token && (
                                    <>
                                        <li><Link to="/signin">Sign in</Link></li>
                                        <li><Link to="/signup">Sign up</Link></li>
                                    </>
                                )}
                            </ul>
                        </div>

                        <div className="footer-links">
                            <ul>
                                <li><Link to={token ? `/attractions/${userId}` : "/signin"}>Attractions</Link></li>
                                <li><Link to={token ? `/destination/${userId}` : "/signin"}>Destinations</Link></li>
                                <li><Link to={token ? `/rental/${userId}` : "/signin"}>Car rental</Link></li>
                                <li><Link to={token ? `/booking/${userId}` : "/signin"}>Booking</Link></li>
                            </ul>
                        </div>
                    </>
                )}
            </div>
            <div className="footer-copyright">
                <p>2026 &copy; TripiGO</p>
            </div>
        </footer>
    );
};

export default Footer;