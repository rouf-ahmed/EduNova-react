import React from 'react';

const CategoriesSection = () => {
    return (
        <>
            {/*  Categories Start  */}
    <div className="container-xxl py-5 edunova-edunova-edunova-category">
        <div className="container">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h6 className="edunova-edunova-edunova-section-title bg-white text-center px-3"> Study Categories</h6>
                <h1 className="mb-5" style={{ color: "#2563EB" }}>Discover Notes & Subjects</h1>
            </div>
            <div className="row g-2 m-2">
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/SSW.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">System Software</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/C++ Prog.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center"> C++</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat3.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">Python</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat4.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">Java</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat5.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">Web Design</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat6.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">Web Development</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat7.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">MySQL</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/CPro.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">C Programming</a>
                        </h5>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Categories End  */}
        </>
    );
};

export default CategoriesSection;