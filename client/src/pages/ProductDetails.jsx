
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API, { getImageUrl } from '../services/api';

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // FETCH PRODUCT DETAILS
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);

                const response = await API.get(`/products/${id}`);

                const productData = response.data.data;

                setProduct(productData);

                // Select first product image
                setSelectedImage(
                    productData.images?.[0] || ''
                );

            } catch (error) {

                console.error('Product Details Error:', error);

                setError(
                    error.response?.data?.message ||
                    'Unable to load product details.'
                );

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);


    // WHATSAPP ENQUIRY
    const handleWhatsAppEnquiry = () => {

        const phoneNumber = '917063562654';

        const message = `Hello Krishna Sweets,

I want to enquire about:

Product: ${product.name}
Price: ₹${product.price}
Weight: ${product.weight}

Please share more details.`;

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    };


    // LOADING
    if (loading) {

        return (
            <div className="container py-5 text-center">

                <div className="spinner-border text-primary"></div>

                <p className="mt-3">
                    Loading product details...
                </p>

            </div>
        );

    }


    // ERROR
    if (error || !product) {

        return (
            <div className="container py-5 text-center">

                <i className="fa fa-exclamation-circle fa-3x text-danger mb-3"></i>

                <h3>Product Not Found</h3>

                <p className="text-muted">
                    {error || 'This product may have been removed.'}
                </p>

                <Link
                    to="/products"
                    className="btn btn-primary rounded-pill px-4"
                >
                    Back to Our Sweets
                </Link>

            </div>
        );

    }


    return (

        <>

            {/* PAGE HEADER */}
            <div className="container-fluid page-header py-6">

                <div className="container text-center">

                    <h1 className="display-4 text-white mb-3">
                        Product Details
                    </h1>

                    <nav aria-label="breadcrumb">

                        <ol className="breadcrumb justify-content-center mb-0">

                            <li className="breadcrumb-item">
                                <Link to="/" className="text-white">
                                    Home
                                </Link>
                            </li>

                            <li className="breadcrumb-item">
                                <Link to="/products" className="text-white">
                                    Our Sweets
                                </Link>
                            </li>

                            <li className="breadcrumb-item text-primary active">
                                {product.name}
                            </li>

                        </ol>

                    </nav>

                </div>

            </div>


            {/* PRODUCT DETAILS SECTION */}
            <div className="container-xxl py-6">

                <div className="container">

                    <div className="row g-5 align-items-start">

                        {/* PRODUCT IMAGE GALLERY */}
                        <div className="col-lg-6">

                            {/* MAIN IMAGE */}
                            <div
                                className="bg-light rounded mb-3 d-flex align-items-center justify-content-center overflow-hidden"
                                style={{ minHeight: '400px' }}
                            >

                                {selectedImage ? (

                                    <img
                                        src={getImageUrl(selectedImage)}
                                        alt={product.name}
                                        className="img-fluid w-100"
                                        style={{
                                            height: '400px',
                                            objectFit: 'contain'
                                        }}
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />

                                ) : (

                                    <div className="text-center py-5">

                                        <i className="fa fa-image fa-4x text-secondary"></i>

                                        <p className="mt-3 text-muted">
                                            No image available
                                        </p>

                                    </div>

                                )}

                            </div>


                            {/* IMAGE THUMBNAILS */}
                            {product.images?.length > 1 && (

                                <div className="d-flex flex-wrap gap-3">

                                    {product.images.map((image, index) => (

                                        <button
                                            type="button"
                                            key={index}
                                            onClick={() => setSelectedImage(image)}
                                            className={`border rounded p-1 ${
                                                selectedImage === image
                                                    ? 'border-primary border-2'
                                                    : 'border-secondary'
                                            }`}
                                            style={{
                                                width: '85px',
                                                height: '85px',
                                                background: '#fff'
                                            }}
                                            aria-label={`View product image ${index + 1}`}
                                        >

                                            <img
                                                src={getImageUrl(image)}
                                                alt={`${product.name} ${index + 1}`}
                                                className="w-100 h-100"
                                                style={{
                                                    objectFit: 'cover'
                                                }}
                                            />

                                        </button>

                                    ))}

                                </div>

                            )}

                            {product.images?.length > 0 && (

                                <p className="text-muted small mt-3">
                                    {product.images.length} product photos available
                                </p>

                            )}

                        </div>


                        {/* PRODUCT INFORMATION */}
                        <div className="col-lg-6">

                            <div className="mb-3">

                                <span className="badge bg-warning text-dark px-3 py-2">
                                    {product.isFeatured
                                        ? 'Featured Sweet'
                                        : 'Our Sweet Collection'}
                                </span>

                            </div>


                            <h2 className="display-6 mb-3">
                                {product.name}
                            </h2>


                            <h3 className="text-primary mb-4">
                                ₹{product.price}
                            </h3>


                            <div className="mb-4">

                                <p className="text-muted mb-2">
                                    <strong>Category:</strong>{' '}
                                    {product.category || 'Our Sweets'}
                                </p>

                                <p className="text-muted mb-2">
                                    <strong>Weight:</strong>{' '}
                                    {product.weight}
                                </p>

                                <p className="mb-2">

                                    <strong>Availability:</strong>{' '}

                                    {product.isAvailable ? (

                                        <span className="text-success">
                                            Available
                                        </span>

                                    ) : (

                                        <span className="text-danger">
                                            Currently Unavailable
                                        </span>

                                    )}

                                </p>

                            </div>


                            <hr />


                            {/* DESCRIPTION */}
                            <h5 className="mb-3">
                                Product Description
                            </h5>

                            <p className="text-muted mb-4">
                                {product.description}
                            </p>


                            {/* WHATSAPP BUTTON */}
                            {product.isAvailable && (

                                <button
                                    type="button"
                                    onClick={handleWhatsAppEnquiry}
                                    className="btn btn-success rounded-pill py-3 px-4 me-2 mb-3"
                                >

                                    <i className="fab fa-whatsapp me-2"></i>

                                    Enquire on WhatsApp

                                </button>

                            )}


                            {/* PHONE BUTTON */}
                            <a
                                href="tel:+917063562654"
                                className="btn btn-primary rounded-pill py-3 px-4 mb-3"
                            >

                                <i className="fa fa-phone-alt me-2"></i>

                                Call Us

                            </a>


                            <div className="mt-4">

                                <Link
                                    to="/products"
                                    className="text-primary"
                                >

                                    <i className="fa fa-arrow-left me-2"></i>

                                    Back to All Sweets

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

}

export default ProductDetails;
