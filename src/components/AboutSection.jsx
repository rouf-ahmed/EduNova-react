import React from 'react';

const AboutSection = () => {
    return (
        <>
            {/*  About Start  */}
    <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s" style={{ minHeight: "400px" }}>
                    <div className="position-relative h-100">
                        <img className="img-fluid position-absolute w-100 h-100" src="img/Aboutimage.jpeg" alt=""
                            style={{ objectFit: "cover" }} />
                    </div>
                </div>
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
                    <h6 className="edunova-edunova-edunova-section-title bg-white text-start pe-3">About Us</h6>
                    <h1 className="mb-4" style={{ color: "#2563EB" }}>Welcome to EduNova</h1>
                    <p className="mb-4">At EduNova, we believe every student deserves access to high-quality learning resources without unnecessary barriers. Our platform brings together premium notes, previous year question papers, and carefully curated study materials to make learning simpler, smarter, and more effective.</p>
                    <p className="mb-4"> Whether you're preparing for semester exams, improving your understanding of a subject, or aiming for academic excellence, EduNova is here to support your journey. Our mission is to empower students with reliable resources, an intuitive learning experience, and a growing academic community that helps every learner succeed with confidence.</p>
                    <div className="row gy-2 gx-4 mb-4">
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right  me-2"></i>Study Notes</p>
                        </div>
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right me-2"></i>Previous Year Question Papers</p>
                        </div>
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right me-2"></i>Subject-Wise Resources</p>
                        </div>
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right me-2"></i>Instant PDF Downloads</p>
                        </div>
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right me-2"></i>Exclusive Premium Content</p>
                        </div>
                        <div className="col-sm-6">
                            <p className="mb-0"><i className="fa fa-arrow-right me-2"></i>Smart Learning Experience</p>
                        </div>
                    </div>
                    <a className="btn text-light py-3 px-5 mt-2" href="about.html">Read More</a>
                </div>
            </div>
        </div>
    </div>
    {/*  About End  */}
        </>
    );
};

export default AboutSection;