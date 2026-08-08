import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import BackToTop from '../components/BackToTop';

export default function Courses() {
    return (
        <>

    <Spinner />


    <Navbar />

    {/*  Header Start  */}
    <div className="container-fluid bg-primary py-5 mb-5 edunova-page-header">
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10 text-center">
                    <h1 className="display-3 text-white animated slideInDown">Courses</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a className="text-white" href="index.html">Home</a></li>
                            <li className="breadcrumb-item text-white active" aria-current="page">Courses</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    {/*  Header End  */}


    {/*  Categories Start  */}
    <div className="container-xxl py-5 edunova-category">
<div className="container pb-5">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h6 className="edunova-section-title bg-white text-center px-3">Categories</h6>
                <h1 className="mb-5" style={{ color: "#2563EB" }}>Popular Topics to Explore</h1>
            </div>
            <div className="row g-2 m-2">
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat1.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">Microsoft Excel</a>
                        </h5>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6  text-center">
                    <div className="content shadow p-3 mb-2 wow fadeInUp" data-wow-delay="0.3s">

                        <img src="img/cat2.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center"> AWS</a>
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

                        <img src="img/cat8.png" className="img-fluid" alt="categories" />

                        <h5 className="my-2">
                            <a href="#" className="text-center">UI/UX Design</a>
                        </h5>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  Categories End  */}



     {/*  Courses Start  */}
      <div className="container pb-5">
         <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
             <h6 className="edunova-section-title bg-white text-center px-3">Study Notes</h6>
             <h1 className="mb-5" style={{ color: "#2563EB" }}>Find Notes for Every Semester</h1>
         </div>

          <div className="row g-5">

             {/*  CARD 1  */}

             <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">

                 <div className="edunova-note-card">

                      <div className="edunova-note-video">
                          <video
                              className="edunova-note-video-media"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              disablePictureInPicture
                              controlsList="nofullscreen nodownload noremoteplayback">
                              <source src="Videos/DBMS.mp4" type="video/mp4" />
                          </video>
                      </div>

                     <h4 className="edunova-note-title">
                         Database Management System
                     </h4>

                     <p className="edunova-note-desc">
                         Organized DBMS notes with diagrams,
                         SQL examples and important university topics.
                     </p>

                     <a href="#" className="edunova-note-btn">
                         Explore Notes
                         <i className="fa fa-arrow-right"></i>
                     </a>

                 </div>

             </div>

                         {/*  CARD 2  */}

             <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.2s">

                 <div className="edunova-note-card">

                      <div className="edunova-note-video">
                          <video
                              className="edunova-note-video-media"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              disablePictureInPicture
                              controlsList="nofullscreen nodownload noremoteplayback">
                              <source src="/Videos/OS.mp4" type="video/mp4" />
                          </video>
                      </div>

                     <h4 className="edunova-note-title">
                         Operating System
                     </h4>

                     <p className="edunova-note-desc">
                         Learn operating system concepts with simplified
                         explanations, diagrams and exam-focused notes.
                     </p>

                     <a href="#" className="edunova-note-btn">
                         Explore Notes
                         <i className="fa fa-arrow-right"></i>
                     </a>

                 </div>

             </div>


             {/*  CARD 3  */}

             <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">

                 <div className="edunova-note-card">

                      <div className="edunova-note-video">
                          <video
                              className="edunova-note-video-media"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              disablePictureInPicture
                              controlsList="nofullscreen nodownload noremoteplayback">
                              <source src="/Videos/DLF.mp4" type="video/mp4" />
                          </video>
                      </div>

                     <h4 className="edunova-note-title">
                         Digital Logic Fundamentals
                     </h4>

                     <p className="edunova-note-desc">
                         Understand logic gates, number systems and digital
                         circuits through easy handwritten notes.
                     </p>

                     <a href="#" className="edunova-note-btn">
                         Explore Notes
                         <i className="fa fa-arrow-right"></i>
                     </a>

                 </div>

             </div>

        </div>

    </div>
    {/*  Courses End  */}


    <Footer />


    <BackToTop />


    {/*  JavaScript Libraries  */}
    
        </>
    );
}
