import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import BackToTop from '../components/BackToTop';

export default function Team() {
    return (
        <>

    <Spinner />


    <Navbar />



    {/*  Header Start  */}
    <div className="container-fluid bg-primary py-5 mb-5 edunova-page-header">
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                    <h1 className="display-3 text-white animated slideInDown">Our Team</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a className="text-white" href="index.html">Home</a></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Team</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    {/*  Header End  */}



    {/*  Team Start  */}
    <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-4">
                <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="edunova-team-item bg-light">
                        <div className="overflow-hidden text-center pt-5">
                            <img className="img-fluid" src="img/FounderRouf.jpeg" alt="" style={{ height: "500px", width: "300px" }} />
                        </div>
                        <div className="position-relative d-flex justify-content-center" style={{ marginTop: "-23px" }}>
                            <div className="bg-light d-flex justify-content-center pt-2 px-1">
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="https://www.linkedin.com/in/rouf-ahmed-412a23337/"><i
                                        className="fab fa-linkedin"></i></a>
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="mailto:rouf17915@gmail.com"><i className="fa fa-envelope"></i></a>
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="https://github.com/rouf-ahmed"><i className="fab fa-github"></i></a>
                            </div>
                        </div>
                        <div className="text-center p-4">
                            <h5 className="mb-0">Abdur Rouf Ahmed</h5>
                            <small>Team Leader</small>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="edunova-team-item bg-light">
                        <div className="overflow-hidden text-center pt-5">
                            <img className="img-fluid" src="img/TeamMember.jpeg" alt="" style={{ height: "500px", width: "300px" }} />
                        </div>
                        <div className="position-relative d-flex justify-content-center" style={{ marginTop: "-23px" }}>
                            <div className="bg-light d-flex justify-content-center pt-2 px-1">
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="https://www.linkedin.com/in/keerti-vishwkarma-8ba754243/"><i
                                        className="fab fa-linkedin"></i></a>
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="mailto:kamalkrishnabarman392@gmail.com"><i className="fa fa-envelope"></i></a>
                                <a target="_blank" className="btn btn-sm-square btn-primary mx-1"
                                    href="https://github.com/keerti1924"><i className="fab fa-github"></i></a>
                            </div>
                        </div>
                        <div className="text-center p-4">
                            <h5 className="mb-0">Kamal Krishna Barman</h5>
                            <small>Team Member</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Team End  */}


    <Footer />


    <BackToTop />


    {/*  JavaScript Libraries  */}
    
        </>
    );
}
