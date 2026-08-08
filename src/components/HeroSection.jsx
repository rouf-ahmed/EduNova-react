import React from 'react';

const HeroSection = () => {
    return (
        <>
            {/*  Carousel Start  */}
    <div id="hero" className="container-fluid p-0 mb-4">
        <div className="owl-carousel edunova-edunova-edunova-header-carousel position-relative">
            <div className="owl-carousel-item position-relative">
                <img className="img-fluid" src="img/HBanner4.jpeg" alt="" />
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
                    style={{ background: "rgba(24, 29, 56, .7)" }}>
                    <div className="container">
                        <div className="row justify-content-start">
                            <div className="col-sm-10 col-lg-7">
                                <h5 className=" text-uppercase mb-3 animated slideInDown" style={{ color: "#fff" }}>Premium Study Resources</h5>
                                <h1 className="display-3 text-white animated slideInDown">Your Journey to Academic Excellence</h1>
                                <p className=" text-white mb-4 pb-2">Discover a smarter way to study with premium notes, previous year questions, and well-structured learning resources designed to support your success throughout every semester.</p>
                                <a href="about.html"
                                    className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Browse Notes</a>
                                <a href="#premium" className="btn btn-light py-md-3 px-md-5 animated slideInRight">Explore Premium</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="owl-carousel-item position-relative">
                <img className="img-fluid" src="img/HBanner3.jpeg" alt="" />
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
                    style={{ background: "rgba(24, 29, 56, .7)" }}>
                    <div className="container">
                        <div className="row justify-content-start">
                            <div className="col-sm-10 col-lg-7">
                                <h5 className=" text-uppercase mb-3 animated slideInDown" style={{ color: "#fff" }}>Learn Smarter</h5>
                                <h1 className="display-3 text-white animated slideInDown">Everything You Need for Exams
                                </h1>
                                <p className=" text-white mb-4 pb-2"> Master every subject with premium notes, PYQs, and smart study resources designed to help you learn better and score higher.</p>
                                <a href="about.html"
                                    className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft">Browse Notes</a>
                                <a href="#premium" className="btn btn-light py-md-3 px-md-5 animated slideInRight">Explore Premium</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Carousel End  */}
        </>
    );
};

export default HeroSection;