
import { useEffect, useState } from 'react';
import { getImageUrl } from '../services/api';

function ProductImageSlider({ images = [], productName }) {

    const [currentIndex, setCurrentIndex] = useState(0);

    // AUTOMATIC SLIDE
    useEffect(() => {

        if (images.length <= 1) return;

        const interval = setInterval(() => {

            setCurrentIndex(prev =>
                (prev + 1) % images.length
            );

        }, 5000);

        return () => clearInterval(interval);

    }, [images.length]);


    // NEXT IMAGE
    const nextImage = () => {

        setCurrentIndex(prev =>
            (prev + 1) % images.length
        );

    };


    // PREVIOUS IMAGE
    const prevImage = () => {

        setCurrentIndex(prev =>
            (prev - 1 + images.length) % images.length
        );

    };


    return (

        <div
            className="position-relative overflow-hidden"
            style={{ height: '250px' }}
        >

            {images.length > 0 ? (

                <img
                    key={currentIndex}
                    src={getImageUrl(images[currentIndex])}
                    alt={`${productName} ${currentIndex + 1}`}
                    className="w-100 h-100"
                    style={{
                        objectFit: 'cover',
                        animation: 'productImageFade 1.2s ease-in-out'
                    }}
                />

            ) : (

                <div className="bg-white d-flex align-items-center justify-content-center h-100">

                    <i className="fa fa-image fa-3x text-secondary"></i>

                </div>

            )}


            {/* LEFT ARROW */}
            {images.length > 1 && (

                <button
                    type="button"
                    onClick={prevImage}
                    className="btn rounded-circle position-absolute top-50 start-0 translate-middle-y ms-2 shadow carousel-arrow"
                    style={{
                        width: '38px',
                        height: '38px',
                        padding: 0,
                        zIndex: 2
                    }}
                    aria-label="Previous image"
                >
                    <i className="fa fa-chevron-left"></i>
                </button>

            )}


            {/* RIGHT ARROW */}
            {images.length > 1 && (

                <button
                    type="button"
                    onClick={nextImage}
                    className="btn rounded-circle position-absolute top-50 end-0 translate-middle-y me-2 shadow carousel-arrow"
                    style={{
                        width: '38px',
                        height: '38px',
                        padding: 0,
                        zIndex: 2
                    }}
                    aria-label="Next image"
                >
                    <i className="fa fa-chevron-right"></i>
                </button>

            )}


            {/* IMAGE COUNTER */}
            {images.length > 1 && (

                <span className="badge bg-dark position-absolute bottom-0 end-0 m-3">

                    {currentIndex + 1} / {images.length}

                </span>

            )}


            {/* SLIDER ANIMATION */}
            <style>
                {`
                    @keyframes productImageFade {
                        from {
                            opacity: 0.5;
                        }
                        to {
                            opacity: 1;
                        }
                    }
                `}
            </style>

        </div>

    );

}

export default ProductImageSlider;
