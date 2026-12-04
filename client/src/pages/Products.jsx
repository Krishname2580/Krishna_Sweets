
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

    // PAGINATION STATES
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 9;


    // FETCH PRODUCTS AND CATEGORIES
    useEffect(() => {

        const fetchData = async () => {

            try {

                setLoading(true);
                setError('');

                const [productResponse, categoryResponse] =
                    await Promise.all([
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


    // FILTER AND SORT PRODUCTS
    const filteredProducts = useMemo(() => {

        let result = products.filter(
            product => product.isAvailable === true
        );


        // SEARCH FILTER
        if (searchTerm.trim()) {

            const search = searchTerm.toLowerCase();

            result = result.filter(product =>
                product.name?.toLowerCase().includes(search) ||
                product.description?.toLowerCase().includes(search)
            );

        }


        // CATEGORY FILTER
        if (selectedCategory !== 'all') {

            result = result.filter(product => {

                const productCategoryId =
                    product.categoryId?._id ||
                    product.categoryId;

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


        // SORT PRODUCTS
        if (sortBy === 'price-low') {

            result.sort((a, b) => a.price - b.price);

        } else if (sortBy === 'price-high') {

            result.sort((a, b) => b.price - a.price);

        } else if (sortBy === 'name') {

            result.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        }

        return result;

    }, [products, categories, selectedCategory, searchTerm, sortBy]);


    // RESET PAGE WHEN FILTERS CHANGE
    useEffect(() => {

        setCurrentPage(1);

    }, [selectedCategory, searchTerm, sortBy]);


    // PAGINATION CALCULATIONS
    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const indexOfLastProduct =
        currentPage * productsPerPage;

    const indexOfFirstProduct =
        indexOfLastProduct - productsPerPage;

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

            // Scroll back to products after changing page
            window.scrollTo({
                top: 450,
                behavior: 'smooth'
            });

        }

    };


    return (

        <>

            {/* PAGE HEADER */}
            <div className="container-fluid page-header py-6">

                <div className="container text-center">

                    <h1 className="display-4 text-white mb-3">
                        Our Sweets
                    </h1>

                    <nav aria-label="breadcrumb">

                        <ol className="breadcrumb justify-content-center mb-0">

                            <li className="breadcrumb-item">
                                <Link to="/" className="text-white">
                                    Home
                                </Link>
                            </li>

                            <li className="breadcrumb-item text-primary active">
                                Our Sweets
                            </li>

                        </ol>

                    </nav>

                </div>

            </div>


            {/* PRODUCTS SECTION */}
            <div className="container-xxl py-6">

                <div className="container">

                    {/* SECTION HEADING */}
                    <div
                        className="text-center mx-auto mb-5"
                        style={{ maxWidth: '600px' }}
                    >

                        <p className="text-primary text-uppercase mb-2">
                            Our Sweet Collection
                        </p>

                        <h1 className="display-6 mb-3">
                            Explore Our Delicious Sweets
                        </h1>

                        <p className="text-muted">
                            Discover our collection of traditional
                            and delicious sweets, freshly prepared
                            with care.
                        </p>

                    </div>


                    {/* SEARCH AND FILTERS */}
                    <div className="row g-3 mb-5">

                        {/* SEARCH */}
                        <div className="col-lg-4 col-md-6">

                            <div className="input-group">

                                <span className="input-group-text bg-white">
                                    <i className="fa fa-search"></i>
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search sweets..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* CATEGORY FILTER */}
                        <div className="col-lg-3 col-md-6">

                            <select
                                className="form-select"
                                value={selectedCategory}
                                onChange={(e) =>
                                    setSelectedCategory(e.target.value)
                                }
                            >

                                <option value="all">
                                    All Categories
                                </option>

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


                        {/* SORT FILTER */}
                        <div className="col-lg-3 col-md-6">

                            <select
                                className="form-select"
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value)
                                }
                            >

                                <option value="default">
                                    Default Sorting
                                </option>

                                <option value="price-low">
                                    Price: Low to High
                                </option>

                                <option value="price-high">
                                    Price: High to Low
                                </option>

                                <option value="name">
                                    Name: A to Z
                                </option>

                            </select>

                        </div>


                        {/* CLEAR FILTERS */}
                        <div className="col-lg-2 col-md-6">

                            <button
                                type="button"
                                className="btn btn-outline-primary w-100"
                                onClick={clearFilters}
                            >
                                <i className="fa fa-refresh me-2"></i>
                                Clear
                            </button>

                        </div>

                    </div>


                    {/* PRODUCT COUNT */}
                    {!loading && !error && (

                        <div className="mb-4">

                            <p className="text-muted">
                                Showing{' '}
                                <strong>
                                    {filteredProducts.length === 0
                                        ? 0
                                        : indexOfFirstProduct + 1}
                                    {' - '}
                                    {Math.min(
                                        indexOfLastProduct,
                                        filteredProducts.length
                                    )}
                                </strong>
                                {' '}of{' '}
                                <strong>
                                    {filteredProducts.length}
                                </strong>
                                {' '}sweets
                            </p>

                        </div>

                    )}


                    {/* LOADING */}
                    {loading && (

                        <div className="text-center py-5">

                            <div className="spinner-border text-primary"></div>

                            <p className="mt-3">
                                Loading our delicious sweets...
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

                        <div className="row g-4">

                            {currentProducts.map(product => (

                                <div
                                    className="col-lg-4 col-md-6"
                                    key={product._id}
                                >

                                    <div className="product-item bg-light rounded overflow-hidden h-100 shadow-sm">


                                        {/* PRODUCT IMAGE SLIDER */}
                                        <div className="position-relative">

                                            <ProductImageSlider
                                                images={product.images || []}
                                                productName={product.name}
                                            />

                                            {product.isFeatured && (
                                                <span className="badge bg-warning text-dark position-absolute top-0 start-0 m-3">
                                                    Featured
                                                </span>
                                            )}

                                        </div>


                                        {/* PRODUCT INFORMATION */}
                                        <div className="p-4 text-center">

                                            <h5 className="mb-2">
                                                {product.name}
                                            </h5>


                                            <h5 className="text-primary mb-2">
                                                ₹{product.price}
                                            </h5>


                                            {product.weight && (

                                                <p className="text-muted mb-2">
                                                    {product.weight}
                                                </p>

                                            )}


                                            <p className="text-muted mb-3">

                                                {product.description?.length > 90
                                                    ? `${product.description.substring(0, 90)}...`
                                                    : product.description}

                                            </p>


                                            {/* DETAILS BUTTON */}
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

                    )}


                    {/* EMPTY STATE */}
                    {!loading && !error && filteredProducts.length === 0 && (

                        <div className="text-center py-5">

                            <i className="fa fa-cookie-bite fa-3x text-primary mb-3"></i>

                            <h4>No Sweets Found</h4>

                            <p className="text-muted">
                                We couldn't find any sweets matching your search.
                            </p>

                            <button
                                type="button"
                                className="btn btn-primary rounded-pill px-4"
                                onClick={clearFilters}
                            >
                                View All Sweets
                            </button>

                        </div>

                    )}


                    {/* PAGINATION */}
                    {!loading && !error && totalPages > 1 && (

                        <div className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5">

                            {/* PREVIOUS BUTTON */}
                            <button
                                type="button"
                                className="btn btn-outline-primary rounded-pill px-3"
                                disabled={currentPage === 1}
                                onClick={() => changePage(currentPage - 1)}
                            >
                                <i className="fa fa-angle-left me-2"></i>
                                Previous
                            </button>


                            {/* PAGE NUMBERS */}
                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map(page => (

                                <button
                                    type="button"
                                    key={page}
                                    className={`btn rounded-circle ${
                                        currentPage === page
                                            ? 'btn-primary'
                                            : 'btn-outline-primary'
                                    }`}
                                    style={{
                                        width: '42px',
                                        height: '42px',
                                        padding: 0
                                    }}
                                    onClick={() => changePage(page)}
                                >
                                    {page}
                                </button>

                            ))}


                            {/* NEXT BUTTON */}
                            <button
                                type="button"
                                className="btn btn-outline-primary rounded-pill px-3"
                                disabled={currentPage === totalPages}
                                onClick={() => changePage(currentPage + 1)}
                            >
                                Next
                                <i className="fa fa-angle-right ms-2"></i>
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </>

    );

}

export default Products;
