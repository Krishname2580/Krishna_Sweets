
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API, { IMAGE_BASE_URL } from '../services/api';

import carouselImage from '../assets/template/img/hero-2.jpg';
import aboutImage1 from '../assets/template/img/about-6.jpg';
import aboutImage2 from '../assets/template/img/about-5.jpg';

import productImage1 from '../assets/template/img/category-1.jpg';
import productImage2 from '../assets/template/img/category-3.jpg';
import productImage3 from '../assets/template/img/category-4.jpg';
import ProductImageSlider from '../components/ProductImageSlider';

function Home() {

    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [featuredLoading, setFeaturedLoading] = useState(true);

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const response = await API.get('/products/all');

                const allProducts = response.data.data || [];

                const featured = allProducts.filter(
                    (product) =>
                        product.isFeatured === true &&
                        product.isAvailable === true
                );

                setFeaturedProducts(featured.slice(0, 6));
            } catch (error) {
                console.error('Featured Products Error:', error);
            } finally {
                setFeaturedLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    const getProductImage = (image) => {
        if (!image) return '';

        if (image.startsWith('http')) return image;

        return `${IMAGE_BASE_URL}${image}`;
    };

    const categories = [
        {
            name: 'Bengali Sweets',
            description: 'Explore traditional Bengali sweet varieties.',
            image: productImage1
        },
        {
            name: 'Milk Sweets',
            description: 'Discover delicious milk-based sweet varieties.',
            image: productImage2
        },
        {
            name: 'Dry Sweets',
            description: 'Explore our selection of dry sweets.',
            image: productImage3
        }
    ];

    const services = [
        {
            icon: 'fa fa-star',
            title: 'Quality Products',
            description: 'Browse our sweet collection and product details.'
        },
        {
            icon: 'fa fa-heart',
            title: 'Made with Care',
            description: 'Discover traditional sweets prepared with care.'
        },
        {
            icon: 'fa fa-phone-alt',
            title: 'Easy Enquiries',
            description: 'Contact our shop by phone or WhatsApp.'
        },
        {
            icon: 'fa fa-truck',
            title: 'Home Delivery',
            description: 'Online ordering and home delivery are coming soon.'
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <div className="container-fluid p-0 pb-5">
                <div className="header-carousel position-relative">
                    <div className="owl-carousel-item position-relative">
                        <img
                            className="img-fluid"
                            src={carouselImage}
                            alt="Krishna Sweets collection"
                        />

                        <div className="owl-carousel-inner">
                            <div className="container">
                                <div className="row justify-content-start">
                                    <div className="col-lg-8 hero-content">

                                        <div className="hero-subtitle">
                                            <span className="hero-line"></span>
                                            <span>Welcome to Krishna Sweets</span>
                                            <span className="hero-line"></span>
                                        </div>

                                        <h1 className="display-1 text-light mb-4 hero-heading">
                                            A Sweet Taste of
                                            <span className="hero-highlight"> Tradition</span>
                                        </h1>

                                        <p className="text-light fs-5 mb-5 hero-description">
                                            Experience the authentic flavours of India with our
                                            delicious collection of traditional sweets, freshly
                                            prepared with love and care.
                                        </p>

                                        <div className="hero-buttons">
                                            <Link
                                                to="/products"
                                                className="btn btn-primary rounded-pill py-3 px-5 hero-button"
                                            >
                                                Explore Our Sweets
                                                <i className="fa fa-arrow-right ms-2"></i>
                                            </Link>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shop Introduction Banner */}
            <div className="container-xxl py-4">
                <div className="container">
                    <div className="bg-primary text-light rounded p-5">
                        <div className="row g-4 align-items-center">
                            <div className="col-lg-7">
                                <h2 className="text-light mb-2">
                                    Discover the Taste of Krishna Sweets
                                </h2>

                                <p className="mb-0">
                                    Browse our sweets catalogue and contact
                                    our shop for product enquiries.
                                </p>
                            </div>

                            <div className="col-lg-5 text-lg-end">
                                <Link
                                    to="/contact"
                                    className="btn btn-light rounded-pill py-3 px-5"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* About Section */}
            {/* About Start */}
            <div className="container-xxl py-6">
                <div className="container">
                    <div className="about-custom-layout">

                        {/* Left Side - Staggered Images */}
                        <div className="about-custom-images">
                            <div className="about-image-bg"></div>

                            <img
                                src={aboutImage1}
                                alt="Traditional sweets"
                                className="about-photo about-photo-one"
                            />

                            <img
                                src={aboutImage2}
                                alt="Sweet shop collection"
                                className="about-photo about-photo-two"
                            />
                        </div>

                        {/* Right Side - About Content */}
                        <div className="about-custom-content">
                            <div className="section-title">
                                <p className="text-primary text-uppercase mb-2">
                                    About Us
                                </p>

                                <h1 className="display-6 mb-4">
                                    Discover the Sweet Taste of Krishna Sweets
                                </h1>
                            </div>

                            <p className="mb-4">
                                Welcome to Krishna Sweets. We take pride in offering
                                delicious traditional sweets prepared with care and
                                attention to quality. Visit our shop and discover
                                a variety of sweets for every occasion.
                            </p>

                            <Link to="/about" className="btn btn-primary rounded-pill py-3 px-5">
                                Read More
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
            {/* About End */}

            {/* Product Categories */}

            <div className="container-xxl bg-light my-6 py-6">
                <div className="container">

                    <div className="text-center mx-auto mb-5" style={{ maxWidth: '500px' }}>
                        <p className="text-primary text-uppercase mb-2">
                            Our Sweet Collection
                        </p>

                        <h1 className="display-6 mb-4">
                            Explore Our Sweet Categories
                        </h1>
                    </div>

                    <div className="row g-4">
                        {categories.map((category, index) => (
                            <div
                                className="col-lg-4 col-md-6"
                                key={category.name}
                            >
                                <div className="product-item d-flex flex-column bg-white rounded overflow-hidden h-100">

                                    <div className="text-center p-4">
                                        <div className="d-inline-block border border-primary rounded-pill px-3 mb-3">
                                            Explore Collection
                                        </div>

                                        <h3 className="mb-3">
                                            {category.name}
                                        </h3>

                                        <span>{category.description}</span>
                                    </div>

                                    {/* Category Image */}
                                    <div className="position-relative mt-auto overflow-hidden">

                                        <img
                                            className="img-fluid w-100"
                                            src={category.image}
                                            alt={category.name}
                                            style={{
                                                height: '250px',
                                                objectFit: 'cover'
                                            }}
                                        />

                                        <div className="product-overlay">
                                            <Link
                                                to="/products"
                                                className="btn btn-lg-square btn-outline-light rounded-circle"
                                                aria-label={`Explore ${category.name}`}
                                            >
                                                <i className="fa fa-eye text-primary"></i>
                                            </Link>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5">
                        <Link
                            to="/products"
                            className="btn btn-primary rounded-pill py-3 px-5"
                        >
                            View All Sweets
                        </Link>
                    </div>

                </div>
            </div>


            {/* Featured Sweets Section */}

            <div className="container-xxl bg-light py-6">
                <div className="container">

                    <div
                        className="text-center mx-auto mb-5"
                        style={{ maxWidth: '600px' }}
                    >
                        <p className="text-primary text-uppercase mb-2">
                            Our Special Collection
                        </p>

                        <h1 className="display-6 mb-3">
                            Featured Sweets
                        </h1>

                        <p>
                            Explore some of our specially selected sweets.
                        </p>
                    </div>

                    {featuredLoading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-3">Loading featured sweets...</p>
                        </div>
                    ) : featuredProducts.length > 0 ? (
                        <div className="row g-4">

                            {featuredProducts.map((product) => (
                                <div
                                    className="col-lg-4 col-md-6"
                                    key={product._id}
                                >
                                    <div className="product-item bg-white rounded overflow-hidden h-100 shadow-sm">

                                        {/* Product Image Slider */}
                                        <div className="position-relative overflow-hidden">
                                            <ProductImageSlider
                                                images={product.images || []}
                                                productName={product.name}
                                            />
                                        </div>

                                        <div className="p-4 text-center">
                                            <h5 className="mb-2">
                                                {product.name}
                                            </h5>

                                            <h5 className="featured-product-price mb-2">
                                                ₹{product.price}
                                            </h5>

                                            {product.weight && (
                                                <p className="text-muted mb-3">
                                                    {product.weight}
                                                </p>
                                            )}

                                            <Link
                                                to={`/products/${product._id}`}
                                                className="btn btn-primary rounded-pill px-4"
                                            >
                                                View Details
                                                <i className="fa fa-arrow-right ms-2"></i>
                                            </Link>
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <i className="fa fa-cookie-bite fa-3x text-primary mb-3"></i>

                            <h4>No Featured Sweets Yet</h4>

                            <p className="text-muted">
                                Our featured collection will appear here soon.
                            </p>
                        </div>
                    )}

                    <div className="text-center mt-5">
                        <Link
                            to="/products"
                            className="btn btn-primary rounded-pill py-3 px-5"
                        >
                            Explore All Sweets
                        </Link>
                    </div>

                </div>
            </div>



            {/* Services Section */}
            <div className="container-xxl py-6">
                <div className="container">
                    <div className="row g-5 align-items-center">

                        <div className="col-lg-5">
                            <p className="text-primary text-uppercase mb-2">
                                What We Offer
                            </p>

                            <h1 className="display-6 mb-4">
                                Discover Krishna Sweets
                            </h1>

                            <p className="mb-5">
                                Explore our catalogue, learn about our
                                products and contact our shop directly
                                for enquiries.
                            </p>

                            <Link
                                to="/contact"
                                className="btn btn-primary rounded-pill py-3 px-5"
                            >
                                Contact Our Shop
                            </Link>
                        </div>

                        <div className="col-lg-7">
                            <div className="row gy-5 gx-4">
                                {services.map((service) => (
                                    <div
                                        className="col-sm-6"
                                        key={service.title}
                                    >
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="flex-shrink-0 btn-square bg-primary rounded-circle me-3">
                                                <i className={`${service.icon} text-white`}></i>
                                            </div>

                                            <h5 className="mb-0">
                                                {service.title}
                                            </h5>
                                        </div>

                                        <span>{service.description}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Coming Soon Section */}
            <div className="container-xxl py-5">
                <div className="container">
                    <div className="bg-light rounded p-5 text-center">
                        <p className="text-primary text-uppercase mb-2">
                            // Coming Soon
                        </p>

                        <h1 className="display-6 mb-3">
                            Online Ordering & Home Delivery
                        </h1>

                        <p className="mb-0">
                            We're working towards bringing online ordering
                            and home delivery to Krishna Sweets.
                            Until then, please contact our shop directly.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
