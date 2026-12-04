
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import ProductImageSlider from '../components/ProductImageSlider';

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('default');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 9;

    // FETCH PRODUCTS AND CATEGORIES
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError('');

                const [productResponse, categoryResponse] = await Promise.all([
                    API.get('/products/all'),
                    API.get('/categories/all')
                ]);

                setProducts(productResponse.data.data || []);
                setCategories(categoryResponse.data.data || []);
            } catch (error) {
                console.error('Products Fetch Error:', error);

                setError(
                    error.response?.data?.message ||
                    'Unable to load sweets. Please try again later.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // FILTER AND SORT
    const filteredProducts = useMemo(() => {
        let result = products.filter(
            product => product.isAvailable === true
        );

        if (searchTerm.trim()) {
            const search = searchTerm.toLowerCase();

            result = result.filter(product =>
                product.name?.toLowerCase().includes(search) ||
                product.description?.toLowerCase().includes(search)
            );
        }

        if (selectedCategory !== 'all') {
            result = result.filter(product => {
                const productCategoryId =
                    product.categoryId?._id || product.categoryId;

                const categoryMatch =
                    productCategoryId === selectedCategory;

                const selectedCategoryData = categories.find(
                    category => category._id === selectedCategory
                );

                const categoryNameMatch =
                    selectedCategoryData &&
                    product.category?.toLowerCase() ===
                    selectedCategoryData.name?.toLowerCase();

                return categoryMatch || categoryNameMatch;
            });
        }

        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'name') {
            result.sort((a, b) =>
                (a.name || '').localeCompare(b.name || '')
            );
        }

        return result;
    }, [products, categories, selectedCategory, searchTerm, sortBy]);

    // RESET PAGINATION WHEN FILTERS CHANGE
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchTerm, sortBy]);

    // PAGINATION
    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = filteredProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    // CLEAR FILTERS
    const clearFilters = () => {
        setSelectedCategory('all');
        setSearchTerm('');
        setSortBy('default');
        setCurrentPage(1);
    };

    // CHANGE PAGE
    const changePage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);

            window.scrollTo({
                top: 450,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            {/* PREMIUM PAGE HEADER */}
            <div className="container-fluid page-header py-6 sweets-page-header">
                <div className="container text-center">
                    <span className="sweets-header-label">
                        A Collection of Happiness
                    </span>

                    <h1 className="display-3 text-white mb-3">
                        Our <span>Sweets</span>
                    </h1>

                    <p className="text-white fs-5 mb-4">
                        Discover traditional flavours and delicious moments
                    </p>

                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center mb-0">
                            <li className="breadcrumb-item">
                                <Link to="/" className="text-white">
                                    Home
                                </Link>
                            </li>

                            <li className="breadcrumb-item text-warning active">
                                Our Sweets
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* PRODUCTS SECTION */}
            <section className="container-xxl py-6 sweets-catalogue-section">
                <div className="container">

                    {/* SECTION HEADING */}
                    <div className="text-center mx-auto sweets-section-heading">
                        <span className="sweets-section-label">
                            <span></span>
                            Our Sweet Collection
                            <span></span>
                        </span>

                        <h2>
                            Explore Our <span>Delicious Sweets</span>
                        </h2>

                        <p>
                            Discover our collection of traditional and
                            delicious sweets, carefully presented for
                            every occasion and every sweet craving.
                        </p>
                    </div>

                    {/* SEARCH AND FILTER PANEL */}
                    <div className="sweets-filter-panel">
                        <div className="row g-3 align-items-center">

                            {/* SEARCH */}
                            <div className="col-lg-4 col-md-6">
                                <label className="sweets-filter-label">
                                    Search Sweets
                                </label>

                                <div className="input-group sweets-input-group">
                                    <span className="input-group-text">
                                        <i className="fa fa-search"></i>
                                    </span>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Find your favourite sweet..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            {/* CATEGORY */}
                            <div className="col-lg-3 col-md-6">
                                <label className="sweets-filter-label">
                                    Select Category
                                </label>

                                <select
                                    className="form-select sweets-select"
                                    value={selectedCategory}
                                    onChange={(e) =>
                                        setSelectedCategory(e.target.value)
                                    }
                                >
                                    <option value="all">All Categories</option>

                                    {categories.map(category => (
                                        <option
                                            key={category._id}
                                            value={category._id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* SORT */}
                            <div className="col-lg-3 col-md-6">
                                <label className="sweets-filter-label">
                                    Sort Products
                                </label>

                                <select
                                    className="form-select sweets-select"
                                    value={sortBy}
                                    onChange={(e) =>
                                        setSortBy(e.target.value)
                                    }
                                >
                                    <option value="default">Default Sorting</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>

                            {/* CLEAR */}
                            <div className="col-lg-2 col-md-6">
                                <label className="sweets-filter-label">
                                    &nbsp;
                                </label>

                                <button
                                    type="button"
                                    className="btn sweets-clear-btn w-100"
                                    onClick={clearFilters}
                                >
                                    <i className="fa fa-refresh me-2"></i>
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* PRODUCT COUNT */}
                    {!loading && !error && (
                        <div className="sweets-result-count">
                            <div>
                                <span className="result-count-icon">
                                    <i className="fa fa-cookie-bite"></i>
                                </span>

                                Showing <strong>
                                    {filteredProducts.length === 0
                                        ? 0
                                        : indexOfFirstProduct + 1}
                                    {' - '}
                                    {Math.min(
                                        indexOfLastProduct,
                                        filteredProducts.length
                                    )}
                                </strong>
                                {' '}of <strong>{filteredProducts.length}</strong> sweets
                            </div>
                        </div>
                    )}

                    {/* LOADING */}
                    {loading && (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-3 text-muted">
                                Preparing our sweet collection...
                            </p>
                        </div>
                    )}

                    {/* ERROR */}
                    {!loading && error && (
                        <div className="alert alert-danger text-center">
                            <i className="fa fa-exclamation-circle me-2"></i>
                            {error}

                            <div className="mt-3">
                                <button
                                    type="button"
                                    className="btn btn-outline-danger"
                                    onClick={() => window.location.reload()}
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* PRODUCT GRID */}
                    {!loading && !error && currentProducts.length > 0 && (
                        <div className="row g-4 sweets-product-grid">
                            {currentProducts.map(product => (
                                <div
                                    className="col-lg-4 col-md-6"
                                    key={product._id}
                                >
                                    <div className="sweets-product-card">

                                        {/* IMAGE */}
                                        <div className="sweets-product-image">
                                            <ProductImageSlider
                                                images={product.images || []}
                                                productName={product.name}
                                            />

                                            {product.isFeatured && (
                                                <span className="sweets-featured-badge">
                                                    <i className="fa fa-star me-1"></i>
                                                    Featured
                                                </span>
                                            )}
                                        </div>

                                        {/* PRODUCT DETAILS */}
                                        <div className="sweets-product-info">
                                            <span className="sweets-product-category">
                                                {product.category || 'Our Collection'}
                                            </span>

                                            <h4>{product.name}</h4>

                                            <div className="sweets-product-price">
                                                ₹{product.price}
                                            </div>

                                            {product.weight && (
                                                <span className="sweets-product-weight">
                                                    <i className="fa fa-weight me-2"></i>
                                                    {product.weight}
                                                </span>
                                            )}

                                            <p>
                                                {product.description?.length > 90
                                                    ? `${product.description.substring(0, 90)}...`
                                                    : product.description}
                                            </p>

                                            <Link
                                                to={`/products/${product._id}`}
                                                className="sweets-details-btn"
                                            >
                                                View Details
                                                <i className="fa fa-arrow-right ms-2"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* EMPTY STATE */}
                    {!loading && !error && filteredProducts.length === 0 && (
                        <div className="sweets-empty-state">
                            <div className="empty-state-icon">
                                <i className="fa fa-cookie-bite"></i>
                            </div>

                            <h3>No Sweets Found</h3>

                            <p>
                                We couldn't find any sweets matching your search.
                                Try another search or clear your filters.
                            </p>

                            <button
                                type="button"
                                className="btn btn-primary rounded-pill px-4 py-3"
                                onClick={clearFilters}
                            >
                                View All Sweets
                            </button>
                        </div>
                    )}

                    {/* PAGINATION */}
                    {!loading && !error && totalPages > 1 && (
                        <div className="sweets-pagination">

                            <button
                                type="button"
                                className="pagination-arrow"
                                disabled={currentPage === 1}
                                onClick={() => changePage(currentPage - 1)}
                            >
                                <i className="fa fa-angle-left me-2"></i>
                                Previous
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map(page => (
                                <button
                                    type="button"
                                    key={page}
                                    className={`pagination-number ${
                                        currentPage === page ? 'active' : ''
                                    }`}
                                    onClick={() => changePage(page)}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                type="button"
                                className="pagination-arrow"
                                disabled={currentPage === totalPages}
                                onClick={() => changePage(currentPage + 1)}
                            >
                                Next
                                <i className="fa fa-angle-right ms-2"></i>
                            </button>
                        </div>
                    )}

                </div>
            </section>
        </>
    );
}

export default Products;
