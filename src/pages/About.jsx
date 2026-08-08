import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import BackToTop from '../components/BackToTop';

export default function About() {
    return (
        <>

    <Spinner />


    <Navbar />

    {/*  Header Start  */}
    <div className="container-fluid bg-primary py-5 mb-5 edunova-page-header">
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                    <h1 className="display-3 text-white animated slideInDown">About Us</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a className="text-white" href="index.html">Home</a></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">About</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    {/*  Header End  */}

    {/*  About Start  */}
    <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-5">

                <div className="col-lg-12 wow fadeInUp" data-wow-delay="0.3s">
                    <h6 className="edunova-section-title bg-white text-start pe-3">About Us</h6>
                    <h1 className="mb-4" style={{ color: "#2563EB" }}>Welcome to EduNova</h1>
                    <p className="mb-4">
                        At EduNova, we believe that every student deserves easy access to reliable, high-quality study resources. Our platform is designed to simplify learning by providing premium notes, previous year question papers (PYQs), and carefully organized academic materials—all in one place.
                    </p>
                    <p className="mb-4">Welcome to EduNova, your trusted destination for premium notes, previous year question papers, and smart study resources. We are committed to making learning simpler, more organized, and more effective for every student. Here's what makes EduNova different:</p>

                    <h3 className="mb-4">Our Vision</h3>
                    <p className="mb-4">At EduNova, we envision a future where every student has access to high-quality learning resources, regardless of their background or location. Our goal is to simplify education through organized notes, PYQs, and smart study materials, empowering learners to achieve academic excellence with confidence.</p>

                    <h3 className="mb-4">Excellence in Learning</h3>
                    <p className="mb-4"> At EduNova, we believe quality education begins with quality resources. That's why we provide trusted notes, PYQs, and exam-focused study materials designed to help students learn confidently, prepare efficiently, and achieve outstanding academic results.</p>

                    <h3 className="mb-4">Empowering Students</h3>

                    <p className="mb-4">At EduNova, we believe every student has the potential to succeed with the right guidance and learning resources. Our platform is built to support academic growth through premium notes, previous year question papers, and carefully organized study materials that make learning simpler, build confidence, and inspire lifelong success.</p>

                    <h3 className="mb-4">Learning, Reimagined</h3>

                    <p className="mb-4">At EduNova, we redefine the way students learn by combining innovative technology with carefully organized study resources. From premium notes and previous year question papers to instant PDF downloads and smart learning tools, every feature is designed to simplify learning, improve productivity, and support academic success.</p>

                    <h3 className="mb-4">Growing Together</h3>

                    <p className="mb-4"> At EduNova, learning goes beyond study materials. We foster a supportive student community where learners can share knowledge, exchange ideas, and grow together, creating an environment that encourages collaboration, confidence, and continuous academic improvement.</p>

                    <h3 className="mb-4">Learning for Every Student</h3>

                    <p className="mb-4">At EduNova, we believe quality education should be accessible to every student. Our platform offers a wide range of premium notes, previous year question papers, and study resources across multiple subjects, helping learners at every stage achieve their academic goals with confidence..</p>

                    <h3 className="mb-4">Always Improving</h3>

                    <p className="mb-4">At EduNova, we are committed to continuous growth and innovation. By listening to student feedback and embracing new ideas, we regularly improve our platform to deliver a better learning experience and meet the evolving academic needs of every learner..</p>

                    <p className=" mt-5 mb-4">Thank you for being a part of the EduNova community. Together, let's learn smarter, grow together, and achieve academic success with confidence.</p>

                </div>

            </div>
        </div>
    </div>
    {/*  About End  */}


    <Footer />


    <BackToTop />


    {/*  JavaScript Libraries  */}
    
        </>
    );
}
