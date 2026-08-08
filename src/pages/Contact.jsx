import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import BackToTop from '../components/BackToTop';

export default function Contact() {
    return (
        <>

    <Spinner />


    <Navbar />


    {/*  Header Start  */}
    <div className="container-fluid bg-primary py-5 mb-5 edunova-page-header">
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                    <h1 className="display-3 text-white animated slideInDown">Contact</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a className="text-white" href="index.html">Home</a></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Contact</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    {/*  Header End  */}


    {/*  Contact Start  */}
    <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h1 className="mb-5 bg-white text-center px-3">Contact Us</h1>

            </div>
            <div className="row g-4 edunova-contact-section-row">
                <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="edunova-contact-info-list">
                        <div className="edunova-contact-info-item">
                            <div className="edunova-contact-info-icon">
                                <i className="fa fa-envelope"></i>
                            </div>
                            <div className="edunova-contact-info-body">
                                <h5 className="edunova-contact-info-title">Email Us</h5>
                                <p className="edunova-contact-info-text">edunovlearning@gmail.com</p>
                                <p className="edunova-contact-info-sub">We'll reply as soon as possible.</p>
                            </div>
                        </div>
                        <div className="edunova-contact-info-item">
                            <div className="edunova-contact-info-icon">
                                <i className="fa fa-phone-alt"></i>
                            </div>
                            <div className="edunova-contact-info-body">
                                <h5 className="edunova-contact-info-title">Call Us</h5>
                                <p className="edunova-contact-info-text">+91 60006 52XXX</p>
                                <p className="edunova-contact-info-sub">Mon – Sat • 10 AM – 7 PM</p>
                            </div>
                        </div>
                        <div className="edunova-contact-info-item">
                            <div className="edunova-contact-info-icon">
                                <i className="fa fa-clock"></i>
                            </div>
                            <div className="edunova-contact-info-body">
                                <h5 className="edunova-contact-info-title">Support Hours</h5>
                                <p className="edunova-contact-info-text">Monday – Saturday</p>
                                <p className="edunova-contact-info-sub">Sunday Closed</p>
                            </div>
                        </div>
                    </div>

                    <div className="edunova-newsletter-compact">
                        <h5 className="edunova-newsletter-compact-title">Stay Updated</h5>
                        <p className="edunova-newsletter-compact-desc">Get premium notes, PYQs, study materials, and the latest updates delivered straight to your inbox.</p>
                        <form className="edunova-newsletter-compact-form" onsubmit="event.preventDefault();">
                            <input type="email" className="edunova-newsletter-compact-input" placeholder="Enter your email" required />
                            <button type="submit" className="edunova-newsletter-compact-btn">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="col-lg-6 col-md-12 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="edunova-contact-form-card">
                        <form>
                            <div className="row g-4 edunova-contact-section-row">
                                <div className="col-md-6">
                                    <div className="edunova-input-group-icon edunova-input-group-icon-left">
                                        <i className="fa fa-user"></i>
                                        <input type="text" className="form-control" id="name" required placeholder="Full Name" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="edunova-input-group-icon edunova-input-group-icon-left">
                                        <i className="fa fa-envelope"></i>
                                        <input type="email" className="form-control" id="email" required placeholder="Email Address" />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="edunova-input-group-icon edunova-input-group-icon-left">
                                        <i className="fa fa-tag"></i>
                                        <input type="text" className="form-control" id="subject" required placeholder="Subject" />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="edunova-input-group-icon edunova-input-group-icon-left">
                                        <i className="fa fa-comment-dots"></i>
                                        <textarea className="form-control" required placeholder="Message" id="message" style={{ height: "160px" }}></textarea>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <button className="btn btn-primary w-100 py-3" type="submit">Send Message</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Contact End  */}


    <Footer />


    <BackToTop />


    {/*  JavaScript Libraries  */}
    
        </>
    );
}
