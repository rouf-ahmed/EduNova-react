import React from 'react';

const FeaturesSection = () => {
    return (
        <>
            {/*  Service Start  */}
    <div id="features" className="container-xxl py-5">
        <div className="container">
            <div className="row g-2 text-center">
                <div className="col-12 wow fadeInUp" data-wow-delay="0.3s">
                    <h6 className="edunova-edunova-edunova-section-title bg-white text-center px-3">FEATURES</h6>
                    <h1 className="mb-5" style={{ color: "#2563EB" }}>Everything You Need</h1>

                </div>
            </div>
            <div className="row g-5">
                <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="edunova-edunova-edunova-service-item text-center pt-3 shadow">
                        <div className="p-4">
                            <img src="img/Feature1.jpeg" alt="" width="60px" className="mb-4" />
                            <h5 className="mb-3">Premium Notes</h5>
                            <p>Access well-organized, subject-wise premium notes to learn efficiently and score higher</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="edunova-edunova-edunova-service-item text-center pt-3 shadow">
                        <div className="p-4">
                            <img src="img/Feature2.jpeg" alt="" width="60px" className="mb-4" />
                            <h5 className="mb-3">Previous Year Questions</h5>
                            <p>Explore free resources or unlock premium materials to study confidently and score higher.</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="edunova-edunova-edunova-service-item text-center pt-3 shadow">
                        <div className="p-4">
                            <img src="img/Feature3.jpeg" alt="" width="60px" className="mb-4" />
                            <h5 className="mb-3">Free & Premium Content</h5>
                            <p>Practice with previous year question papers, solutions, and exam-focused explanations.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="edunova-edunova-edunova-service-item text-center pt-3 shadow">
                        <div className="p-4">
                            <img src="img/Feature4.jpeg" alt="" width="60px" className="mb-4" />
                            <h5 className="mb-3">One-click Download</h5>
                            <p>Download high-quality PDF notes instantly with one click and study anytime, anywhere.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Service End  */}
        </>
    );
};

export default FeaturesSection;