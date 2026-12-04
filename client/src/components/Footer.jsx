
import { Link } from 'react-router-dom';

const Footer = () => {
    const phoneNumber = '917063562654';

    const shopAddress =
        'Radhanagar Hattala, Amlagora, Paschim Medinipur, West Bengal 721121, India';

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopAddress)}`;

    return (
        <div
            className="container-fluid bg-dark text-light footer my-6 mb-0 py-5 wow fadeIn"
        >
            <div className="container py-5">
                <div className="row g-5">

                    {/* Shop Information */}
                    <div className="col-lg-4 col-md-6">
                        <h2 className="text-primary mb-4">
                            Krishna Sweets
                        </h2>

                        <p>
                            Welcome to Krishna Sweets.
                            Explore our collection of delicious sweets
                            and contact us for enquiries.
                        </p>

                        <a
                            href={`https://wa.me/${phoneNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary rounded-pill px-4 mt-3"
                        >
                            <i className="fab fa-whatsapp me-2"></i>
                            WhatsApp Us
                        </a>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h4 className="text-light mb-4">
                            Quick Links
                        </h4>

                        <Link className="btn btn-link text-light" to="/">
                            Home
                        </Link>

                        <Link className="btn btn-link text-light" to="/about">
                            About Us
                        </Link>

                        <Link className="btn btn-link text-light" to="/products">
                            Our Sweets
                        </Link>

                        <Link className="btn btn-link text-light" to="/contact">
                            Contact Us
                        </Link>
                    </div>

                    {/* Contact Details */}
                    <div className="col-lg-3 col-md-6">
                        <h4 className="text-light mb-4">
                            Contact Details
                        </h4>

                        <p>
                            <i className="fa fa-map-marker-alt me-3"></i>
                            Radhanagar Hattala, PO-Amlagora,
                            Paschim Medinipur, West Bengal - 721121
                        </p>

                        <p>
                            <i className="fa fa-phone-alt me-3"></i>
                            <a
                                href={`tel:+${phoneNumber}`}
                                className="text-light"
                            >
                                +91 70635 62654
                            </a>
                        </p>

                        <p>
                            <i className="fa fa-map me-3"></i>
                            <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-light"
                            >
                                View Shop Location
                            </a>
                        </p>
                    </div>

                    {/* Opening Hours */}
                    <div className="col-lg-3 col-md-6">
                        <h4 className="text-light mb-4">
                            Opening Hours
                        </h4>

                        <h6 className="text-primary">
                            Monday - Sunday
                        </h6>

                        <p className="mb-2">
                            Morning: 6:30 AM - 2:00 PM
                        </p>

                        <p className="mb-2">
                            Evening: 5:00 PM - 10:00 PM
                        </p>

                        <p className="text-success">
                            <i className="fa fa-check-circle me-2"></i>
                            Open Every Day
                        </p>
                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="container">
                <div className="border-top border-secondary pt-4">
                    <div className="row">
                        <div className="col-md-12 text-center">
                            <p className="mb-0">
                                &copy; {new Date().getFullYear()}{' '}
                                <span className="text-primary">
                                    Krishna Sweets
                                </span>
                                . All Rights Reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
