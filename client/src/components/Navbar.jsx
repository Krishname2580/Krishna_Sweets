
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const phoneNumber = '917063562654';

    const closeMenu = () => setMenuOpen(false);

    const navLinkClass = ({ isActive }) =>
        `nav-item nav-link ${isActive ? 'active' : ''}`;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark py-lg-0 px-lg-5 wow fadeIn">
            <div className="container-fluid">

                <NavLink
                    to="/"
                    className="navbar-brand ms-4 ms-lg-0"
                    onClick={closeMenu}
                >
                    <h1 className="text-primary m-0">
                        Krishna Sweets
                    </h1>
                </NavLink>

                <button
                    className="navbar-toggler me-4"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <div className="navbar-nav ms-auto p-4 p-lg-0">

                        <NavLink
                            to="/"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/about"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            About
                        </NavLink>

                        <NavLink
                            to="/products"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            Our Sweets
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            Contact
                        </NavLink>

                        <a
                            href={`https://wa.me/${phoneNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-item nav-link"
                            onClick={closeMenu}
                        >
                            WhatsApp
                        </a>

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
