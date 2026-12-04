
import { useState } from 'react';

const Contact = () => {
    const phoneNumber = '917063562654';

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const whatsappMessage = `
Hello Krishna Sweets!

Name: ${formData.name}
Phone: ${formData.phone}

Enquiry: ${formData.message}
        `;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, '_blank', 'noopener,noreferrer');

        setFormData({
            name: '',
            phone: '',
            message: ''
        });
    };


    const shopAddress =
        'Vill-New Sree Krishna Mistanno Vandar, Radhanagar Durga Mandir, Amlagora, Dist-Paschim Medinipur, West Bengal 721121, India';

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopAddress)}`;


    return (
        <>
            {/* Page Header */}
            <div className="container-fluid page-header py-6 wow fadeIn">
                <div className="container text-center pt-5 pb-3">
                    <h1 className="display-4 text-white">Contact Us</h1>
                    <p className="text-white">
                        We'd love to hear from you!
                    </p>
                </div>
            </div>

            {/* Contact Information */}
            <div className="container-xxl py-6">
                <div className="container">
                    <div className="text-center mx-auto mb-5">
                        <p className="text-primary text-uppercase mb-2">
                            Get In Touch
                        </p>
                        <h1 className="display-6 mb-4">
                            Contact Krishna Sweets
                        </h1>
                        <p>
                            Have a question about our sweets or want to make
                            an enquiry? Contact us by phone or WhatsApp.
                        </p>
                    </div>

                    <div className="row g-4 mb-5">
                        <div className="col-lg-6">
                            <div className="bg-light rounded p-4 text-center h-100">
                                <i className="fa fa-phone fa-2x text-primary mb-3"></i>
                                <h4>Call Us</h4>
                                <p>Contact us directly for enquiries.</p>
                                <a
                                    href={`tel:+${phoneNumber}`}
                                    className="btn btn-primary rounded-pill px-4"
                                >
                                    +91 70635 62654
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="bg-light rounded p-4 text-center h-100">
                                <i className="fab fa-whatsapp fa-2x text-primary mb-3"></i>
                                <h4>WhatsApp</h4>
                                <p>Send us your questions on WhatsApp.</p>
                                <a
                                    href={`https://wa.me/${phoneNumber}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary rounded-pill px-4"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Shop Address */}
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-10">
                            <div className="bg-light rounded p-5 text-center">
                                <i className="fa fa-map-marker-alt fa-2x text-primary mb-3"></i>

                                <h3>Visit Our Shop</h3>

                                <p className="mb-3">
                                    New Sree Krishna Mistanno Vandar,
                                    <br />
                                    Hattala Market,
                                    <br />
                                    Radhanagar,
                                    <br />
                                    Paschim Medinipur,
                                    <br />
                                    West Bengal - 721121, India.
                                </p>

                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary rounded-pill px-4"
                                >
                                    <i className="fa fa-map-marker-alt me-2"></i>
                                    View on Google Maps
                                </a>

                                <div className="mt-4">
                                    <iframe
                                        title="Krishna Sweets Location"
                                        src={`https://maps.google.com/maps?q=${encodeURIComponent(shopAddress)}&output=embed`}
                                        width="100%"
                                        height="350"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        allowFullScreen
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Opening Hours */}
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8">
                            <div className="bg-light rounded p-5 text-center">
                                <i className="fa fa-clock fa-2x text-primary mb-3"></i>

                                <h3 className="mb-4">Our Opening Hours</h3>

                                <div className="d-flex justify-content-between border-bottom py-3">
                                    <strong>
                                        <i className="fa fa-sun me-2 text-warning"></i>
                                        Morning
                                    </strong>
                                    <span>6:30 AM - 2:00 PM</span>
                                </div>

                                <div className="d-flex justify-content-between py-3">
                                    <strong>
                                        <i className="fa fa-moon me-2 text-primary"></i>
                                        Evening
                                    </strong>
                                    <span>5:00 PM - 10:00 PM</span>
                                </div>
                                <p className="text-success mt-3 mb-0">
                                    <i className="fa fa-check-circle me-2"></i>
                                    Open Every Day — Monday to Sunday
                                </p>
                                <p className="text-muted mt-3 mb-0">
                                    We look forward to serving you!
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* Enquiry Form */}
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="bg-light rounded p-5">
                                <div className="text-center mb-4">
                                    <h2>Send Us an Enquiry</h2>
                                    <p>
                                        Fill in your details and continue
                                        through WhatsApp.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                name="name"
                                                className="form-control"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <input
                                                type="tel"
                                                name="phone"
                                                className="form-control"
                                                placeholder="Your Phone Number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <textarea
                                                name="message"
                                                className="form-control"
                                                rows="5"
                                                placeholder="Write Your Enquiry"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-12 text-center">
                                            <button
                                                type="submit"
                                                className="btn btn-primary rounded-pill py-3 px-5"
                                            >
                                                Send Enquiry on WhatsApp
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;
