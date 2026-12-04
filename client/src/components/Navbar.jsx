
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const phoneNumber = '917063562654';

    const closeMenu = () => setMenuOpen(false);

    const navLinkClass = ({ isActive }) =>
        `nav-item nav-link ${isActive ? 'active' : ''}`;

    return (
        <nav className="navbar navbar-expand-lg navbar-light py-lg-0 px-lg-5 wow fadeIn">
            <div className="container-fluid">

                {/* Brand */}
                <NavLink
                    to="/"
                    className="navbar-brand ms-4 ms-lg-0"
                    onClick={closeMenu}
                >
                    <h1 className="m-0 navbar-logo">
                        <i className="fa fa-birthday-cake me-2"></i>
                        Krishna <span>Sweets</span>
                    </h1>
                    <small className="navbar-tagline">
                        A Sweet Taste of Tradition
                    </small>
                </NavLink>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler me-4"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <div className="navbar-nav ms-auto p-4 p-lg-0">

                        <NavLink to="/" className={navLinkClass} onClick={closeMenu}>
                            Home
                        </NavLink>

                        <NavLink to="/about" className={navLinkClass} onClick={closeMenu}>
                            About
                        </NavLink>

                        <NavLink to="/products" className={navLinkClass} onClick={closeMenu}>
                            Our Sweets
                        </NavLink>

                        <NavLink to="/contact" className={navLinkClass} onClick={closeMenu}>
                            Contact
                        </NavLink>

                        <a
                            href={`https://wa.me/${phoneNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-item nav-link whatsapp-nav-link"
                            onClick={closeMenu}
                        >
                            <i className="fab fa-whatsapp me-2"></i>
                            WhatsApp
                        </a>

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
