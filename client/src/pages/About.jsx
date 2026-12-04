
import { Link } from 'react-router-dom';

import aboutImage1 from '../assets/template/img/about-1.jpg';
import aboutImage2 from '../assets/template/img/about-2.jpg';

function About() {
    return (
        <>
            {/* Page Header */}
            <div className="container-fluid page-header py-6">
                <div className="container text-center">
                    <h1 className="display-4 text-white mb-3">
                        About Us
                    </h1>

                    <p className="text-white mb-0">
                        Welcome to Krishna Sweets
                    </p>
                </div>
            </div>

            {/* About Content */}
            <div className="container-xxl py-6">
                <div className="container">
                    <div className="row g-5 align-items-center">

                        <div className="col-lg-6">
                            <div className="row img-twice position-relative h-100">
                                <div className="col-6">
                                    <img
                                        src={aboutImage1}
                                        className="img-fluid rounded"
                                        alt="Krishna Sweets collection"
                                    />
                                </div>

                                <div className="col-6 align-self-end">
                                    <img
                                        src={aboutImage2}
                                        className="img-fluid rounded"
                                        alt="Traditional sweets"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <p className="text-primary text-uppercase mb-2">
                                // About Krishna Sweets
                            </p>

                            <h1 className="display-6 mb-4">
                                A Place for Sweet Moments
                            </h1>

                            <p className="mb-4">
                                Welcome to Krishna Sweets. Explore our
                                collection of traditional Indian sweets
                                and discover delicious treats for
                                everyday moments and special occasions.
                            </p>

                            <p className="mb-4">
                                We aim to make it easy for customers
                                to browse our products and contact
                                our shop for enquiries about availability
                                and other details.
                            </p>

                            <div className="row g-3 mb-4">
                                <div className="col-sm-6">
                                    <i className="fa fa-check text-primary me-2"></i>
                                    Sweet Collection
                                </div>

                                <div className="col-sm-6">
                                    <i className="fa fa-check text-primary me-2"></i>
                                    Product Catalogue
                                </div>

                                <div className="col-sm-6">
                                    <i className="fa fa-check text-primary me-2"></i>
                                    Direct Enquiries
                                </div>

                                <div className="col-sm-6">
                                    <i className="fa fa-check text-primary me-2"></i>
                                    Customer Support
                                </div>
                            </div>

                            <Link
                                to="/products"
                                className="btn btn-primary rounded-pill py-3 px-5"
                            >
                                Explore Our Sweets
                            </Link>
                        </div>

                    </div>
                </div>
            </div>

            {/* Delivery Announcement */}
            <div className="container-xxl py-5">
                <div className="container">
                    <div className="bg-light rounded p-5 text-center">
                        <h2 className="mb-3">
                            Online Delivery Coming Soon!
                        </h2>

                        <p className="mb-0">
                            For current product enquiries, please
                            contact Krishna Sweets directly.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;
