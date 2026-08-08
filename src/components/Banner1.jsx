import React from 'react';

const Banner1 = () => {
    return (
        <>
            {/*  Banner-1 Start  */}
    <div className="container-xxl py-5 pt-5 bg-light">
        <div className="container">
            <div className="row g-5 ">
                <div className="col-lg-6 p-5 wow fadeInUp" data-wow-delay="0.3s">

                    <h1 className="mb-4" style={{ color: "#2563EB" }}>Explore Free Study Resources</h1>
                    <p className="mb-4">Start your learning journey with free notes, previous year question papers, and essential study resources. Access high-quality materials designed to strengthen your concepts and help you prepare confidently for every exam.</p>

                    <a className="btn text-light py-3 px-5 mt-2" href="#premium">Get Started</a>
                </div>
                <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s" style={{ minHeight: "400px" }}>
                    <div className="position-relative h-100">
                        <img className="img-fluid position-absolute w-100 h-100" src="img/StudyResourceImg.jpeg" alt=""
                            style={{ objectFit: "cover" }} />
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Banner-1 End  */}
        </>
    );
};

export default Banner1;