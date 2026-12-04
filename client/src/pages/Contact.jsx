
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
    const phoneNumber = '917063562654';

    const shopAddress =
        'Radhanagar Hattala, PO-Amlagora, Dist-Paschim Medinipur, West Bengal - 721121, India';

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const whatsappMessage = `
Hello Krishna Sweets!

I would like to make an enquiry.

Name: ${formData.name}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}
        `.trim();

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            {/* PAGE HEADER */}
            <div className="container-fluid page-header py-6 contact-page-header">
                <div className="container text-center">

                    <span className="contact-header-label">
                        We'd Love to Hear From You
                    </span>

                    <h1 className="display-3 text-white mb-3">
                        Contact <span>Us</span>
                    </h1>

                    <p className="text-white fs-5 mb-4">
                        We're always happy to connect with you
                    </p>

                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center mb-0">
                            <li className="breadcrumb-item">
                                <Link to="/" className="text-white">
                                    Home
                                </Link>
                            </li>

                            <li className="breadcrumb-item text-warning active">
                                Contact
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* CONTACT SECTION */}
            <section className="container-xxl py-6 contact-main-section">
                <div className="container">

                    {/* SECTION HEADING */}
                    <div className="text-center mx-auto contact-section-heading">
                        <span className="contact-section-label">
                            <span></span>
                            Get In Touch
                            <span></span>
                        </span>

                        <h2>
                            Let's Make Your <span>Moments Sweeter</span>
                        </h2>

                        <p>
                            Have a question about our sweets or want to know
                            more about Krishna Sweets? Get in touch with us.
                            We would be delighted to hear from you.
                        </p>
                    </div>

                    {/* CONTACT CARDS */}
                    <div className="row g-4 contact-info-row">

                        {/* PHONE */}
                        <div className="col-lg-4 col-md-6">
                            <div className="contact-info-card">
                                <div className="contact-info-icon">
                                    <i className="fa fa-phone-alt"></i>
                                </div>

                                <h4>Call Us</h4>

                                <p>
                                    Have a question? Give us a call.
                                </p>

                                <a href="tel:+917063562654">
                                    +91 70635 62654
                                </a>
                            </div>
                        </div>

                        {/* WHATSAPP */}
                        <div className="col-lg-4 col-md-6">
                            <div className="contact-info-card">
                                <div className="contact-info-icon whatsapp-icon">
                                    <i className="fab fa-whatsapp"></i>
                                </div>

                                <h4>WhatsApp</h4>

                                <p>
                                    Message us for enquiries and assistance.
                                </p>

                                <a
                                    href={`https://wa.me/${phoneNumber}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Chat With Us
                                </a>
                            </div>
                        </div>

                        {/* ADDRESS */}
                        <div className="col-lg-4 col-md-12">
                            <div className="contact-info-card">
                                <div className="contact-info-icon">
                                    <i className="fa fa-map-marker-alt"></i>
                                </div>

                                <h4>Visit Our Shop</h4>

                                <p>
                                    We'd love to welcome you.
                                </p>

                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopAddress)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Get Directions
                                    <i className="fa fa-arrow-right ms-2"></i>
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* CONTACT FORM AND SHOP DETAILS */}
                    <div className="row g-5 align-items-stretch contact-content-row">

                        {/* CONTACT FORM */}
                        <div className="col-lg-7">
                            <div className="contact-form-card">

                                <span className="contact-form-label">
                                    Send Us a Message
                                </span>

                                <h3>How Can We Help You?</h3>

                                <p className="contact-form-description">
                                    Fill in the details below. Your enquiry
                                    will open directly in WhatsApp.
                                </p>

                                <form onSubmit={handleSubmit}>

                                    <div className="row g-4">

                                        <div className="col-md-6">
                                            <label htmlFor="contact-name">
                                                Your Name *
                                            </label>

                                            <input
                                                type="text"
                                                id="contact-name"
                                                name="name"
                                                className="form-control"
                                                placeholder="Enter your name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="contact-phone">
                                                Phone Number *
                                            </label>

                                            <input
                                                type="tel"
                                                id="contact-phone"
                                                name="phone"
                                                className="form-control"
                                                placeholder="Enter your phone number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                pattern="[0-9+\-\s]{7,20}"
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label htmlFor="contact-subject">
                                                Subject *
                                            </label>

                                            <input
                                                type="text"
                                                id="contact-subject"
                                                name="subject"
                                                className="form-control"
                                                placeholder="What is your enquiry about?"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label htmlFor="contact-message">
                                                Your Message *
                                            </label>

                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                className="form-control"
                                                rows="5"
                                                placeholder="Write your message here..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-12">
                                            <button
                                                type="submit"
                                                className="contact-submit-btn"
                                            >
                                                <i className="fab fa-whatsapp me-2"></i>
                                                Send Enquiry on WhatsApp
                                                <i className="fa fa-arrow-right ms-2"></i>
                                            </button>
                                        </div>

                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* SHOP DETAILS */}
                        <div className="col-lg-5">
                            <div className="contact-details-card">

                                <span className="contact-form-label">
                                    Visit Krishna Sweets
                                </span>

                                <h3>Come Say Hello!</h3>

                                <p className="contact-details-intro">
                                    Visit our shop and discover the sweetness
                                    of traditional flavours.
                                </p>

                                {/* ADDRESS */}
                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">
                                        <i className="fa fa-map-marker-alt"></i>
                                    </div>

                                    <div>
                                        <h5>Our Address</h5>
                                        <p>{shopAddress}</p>
                                    </div>
                                </div>

                                {/* PHONE */}
                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">
                                        <i className="fa fa-phone-alt"></i>
                                    </div>

                                    <div>
                                        <h5>Phone Number</h5>
                                        <a href="tel:+917063562654">
                                            +91 70635 62654
                                        </a>
                                    </div>
                                </div>

                                {/* OPENING HOURS */}
                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">
                                        <i className="fa fa-clock"></i>
                                    </div>

                                    <div>
                                        <h5>Opening Hours</h5>

                                        <p>Monday – Sunday</p>

                                        <p>
                                            6:30 AM – 2:00 PM
                                            <br />
                                            5:00 PM – 10:00 PM
                                        </p>
                                    </div>
                                </div>

                                {/* SOCIAL / WHATSAPP */}
                                <a
                                    href={`https://wa.me/${phoneNumber}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-whatsapp-btn"
                                >
                                    <i className="fab fa-whatsapp me-2"></i>
                                    Connect on WhatsApp
                                </a>

                            </div>
                        </div>
                    </div>

                    {/* GOOGLE MAP */}
                    <div className="contact-map-section">

                        <div className="contact-map-heading">
                            <div>
                                <span className="contact-form-label">
                                    Find Our Location
                                </span>

                                <h3>Visit Our Shop</h3>
                            </div>

                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopAddress)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-map-link"
                            >
                                Open in Google Maps
                                <i className="fa fa-external-link-alt ms-2"></i>
                            </a>
                        </div>

                        <div className="contact-map-wrapper">
                            <iframe
                                title="Krishna Sweets Location"
                                src={`https://maps.google.com/maps?q=${encodeURIComponent(shopAddress)}&output=embed`}
                                width="100%"
                                height="420"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                </div>
            </section>

            {/* COMING SOON BANNER */}
            <section className="container-xxl pb-6">
                <div className="container">
                    <div className="contact-coming-soon">
                        <div className="contact-coming-soon-icon">
                            <i className="fa fa-motorcycle"></i>
                        </div>

                        <div>
                            <span>Something Sweet Is Coming</span>
                            <h3>Online Ordering & Home Delivery</h3>
                            <p>
                                We're working on bringing your favourite
                                sweets closer to you. Stay connected!
                            </p>
                        </div>

                        <Link to="/products" className="contact-coming-soon-btn">
                            Explore Our Sweets
                            <i className="fa fa-arrow-right ms-2"></i>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;
