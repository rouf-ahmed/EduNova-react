import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import BackToTop from '../components/BackToTop';

export default function Testimonial() {
    return (
        <>

    <Spinner />


    <Navbar />



    {/*  Header Start  */}
    <div className="container-fluid bg-primary py-5 mb-5 edunova-page-header">
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                    <h1 className="display-3 text-white animated slideInDown">Student Reviews</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a className="text-white" href="index.html">Home</a></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Reviews</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    {/*  Header End  */}


    {/*  Testimonial Start  */}
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container">
            <div className="text-center">
                <h1 className=" bg-white text-center px-3" style={{ color: "#2563EB" }}>Success stories</h1>
                <p className="mb-5">See how EduNova helps students learn smarter and score better.</p>
            </div>
            <div className="owl-carousel edunova-testimonial-carousel position-relative">
                <div className="testimonial-item text-center">
                    <img className="border rounded-circle p-2 mx-auto mb-3" src="img/Shahid.jpeg"
                        style={{ width: "80px", height: "80px" }} />
                    <h5 className="mb-0">Shahid Afridi</h5>
                    <div className="edunova-testimonial-text bg-light text-center p-4">
                        <p className="mb-0">The study materials on EduNova are clear, structured, and exam-focused. It has become one of my go-to resources for semester preparation and academic success.</p>
                    </div>
                </div>
                <div className="testimonial-item text-center">
                    <img className="border rounded-circle p-2 mx-auto mb-3" src="img/Rakiful.jpeg"
                        style={{ width: "80px", height: "80px" }} />
                    <h5 className="mb-0">Rakiful Islam</h5>
                    <div className="edunova-testimonial-text bg-light text-center p-4">
                        <p className="mb-0">As a student, finding reliable study materials in one place was a game-changer. The notes are easy to understand, exam-focused, and helped me prepare effectively. Highly recommended!</p>
                    </div>
                </div>
                <div className="testimonial-item text-center">
                    <img className="border rounded-circle p-2 mx-auto mb-3" src="img/Jahidul.jpeg"
                        style={{ width: "80px", height: "80px" }} />
                    <h5 className="mb-0">Jahidul Islam</h5>
                    <div className="edunova-testimonial-text bg-light text-center p-4">
                        <p className="mb-0">I've used EduNova for multiple subjects, and the experience has been excellent. The notes are well-structured, easy to follow, and extremely helpful for semester exam preparation and success.</p>
                    </div>
                </div>
                <div className="testimonial-item text-center">
                    <img className="border rounded-circle p-2 mx-auto mb-3" src="img/Megha.jpeg"
                        style={{ width: "80px", height: "80px" }} />
                    <h5 className="mb-0">Megha Shah</h5>
                    <div className="edunova-testimonial-text bg-light text-center p-4">
                        <p className="mb-0">EduNova's Previous Year Question Papers helped me understand exam patterns, focus on important topics, and practice effectively. They played a key role in boosting my confidence before exams.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Testimonial End  */}


    <Footer />


    <BackToTop />


    {/*  JavaScript Libraries  */}
    
        </>
    );
}
