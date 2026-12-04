
import { Link } from 'react-router-dom';

import aboutImage1 from '../assets/template/img/about-7.jpg';
import aboutImage2 from '../assets/template/img/about-9.jpg';

function About() {
    return (
        <>
            {/* Page Header */}
            <div className="container-fluid page-header py-6 about-page-header">
                <div className="container text-center">
                    <span className="about-header-label">
                        Discover Our Story
                    </span>

                    <h1 className="display-3 text-white mb-3">
                        About <span>Krishna Sweets</span>
                    </h1>

                    <p className="text-white fs-5 mb-0">
                        A Sweet Taste of Tradition
                    </p>
                </div>
            </div>

            {/* About Section */}
            <section className="container-xxl py-6 about-main-section">
                <div className="container">
                    <div className="row align-items-center g-5">

                        {/* Image Section */}
                        <div className="col-lg-6">
                            <div className="about-modern-gallery">

                                <div className="about-gallery-decoration"></div>

                                <div className="about-image-one">
                                    <img
                                        src={aboutImage1}
                                        alt="Krishna Sweets collection"
                                    />
                                </div>

                                <div className="about-image-two">
                                    <img
                                        src={aboutImage2}
                                        alt="Traditional Indian sweets"
                                    />
                                </div>

                                <div className="about-gallery-caption">
                                    <i className="fa fa-birthday-cake"></i>
                                    <span>Sweet Moments, Happy Memories</span>
                                </div>

                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="col-lg-6">
                            <div className="about-modern-content">

                                <span className="about-section-label">
                                    <span></span>
                                    About Krishna Sweets
                                </span>

                                <h2 className="about-main-heading">
                                    Bringing Sweetness to
                                    <span> Every Moment</span>
                                </h2>

                                <p className="about-description">
                                    Welcome to Krishna Sweets, your destination
                                    for exploring a delicious collection of
                                    traditional Indian sweets.
                                </p>

                                <p className="about-description">
                                    From everyday treats to special occasions,
                                    discover our sweet collection and contact
                                    our shop directly for product availability
                                    and enquiries.
                                </p>

                                {/* Features */}
                                <div className="about-feature-grid">

                                    <div className="about-feature">
                                        <i className="fa fa-check"></i>
                                        <span>Traditional Sweet Collection</span>
                                    </div>

                                    <div className="about-feature">
                                        <i className="fa fa-check"></i>
                                        <span>Product Catalogue</span>
                                    </div>

                                    <div className="about-feature">
                                        <i className="fa fa-check"></i>
                                        <span>Direct Product Enquiries</span>
                                    </div>

                                    <div className="about-feature">
                                        <i className="fa fa-check"></i>
                                        <span>Customer Support</span>
                                    </div>

                                </div>

                                <Link
                                    to="/products"
                                    className="btn btn-primary rounded-pill py-3 px-5 about-explore-btn"
                                >
                                    Explore Our Sweets
                                    <i className="fa fa-arrow-right ms-2"></i>
                                </Link>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Coming Soon Section */}
            <section className="container-xxl pb-6">
                <div className="container">
                    <div className="about-delivery-banner">

                        <div className="about-delivery-icon">
                            <i className="fa fa-truck"></i>
                        </div>

                        <div className="about-delivery-content">
                            <span>Something Sweet Is Coming!</span>

                            <h2>Online Ordering & Delivery</h2>

                            <p>
                                Online ordering and home delivery are
                                coming soon. Until then, contact us
                                directly for product enquiries.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="btn btn-light rounded-pill py-3 px-4"
                        >
                            Contact Us
                            <i className="fa fa-arrow-right ms-2"></i>
                        </Link>

                    </div>
                </div>
            </section>
        </>
    );
}

export default About;
