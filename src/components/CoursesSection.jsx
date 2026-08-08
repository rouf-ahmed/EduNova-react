import React from 'react';

const CoursesSection = () => {
    return (
        <>
            {/*  Courses Start  */}
   <div id="notes" className="container pb-5">
       <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
           <h6 className="edunova-edunova-edunova-section-title bg-white text-center px-3">Study Notes</h6>
           <h1 className="mb-5" style={{ color: "#2563EB" }}>Find Notes for Every Semester</h1>
       </div>

        <div className="row g-5">

           {/*  CARD 1  */}

           <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">

               <div className="edunova-edunova-edunova-note-card">

                    <div className="edunova-edunova-edunova-note-video">
                        <video
                            className="edunova-edunova-edunova-edunova-edunova-edunova-note-video-media"
                            autoplay
                            muted
                            loop
                            playsinline
                            preload="metadata"
                            disablePictureInPicture
                            controlsList="nofullscreen nodownload noremoteplayback">
                            <source src="videos/dbms.mp4" type="video/mp4" />
                        </video>
                    </div>

                   <h4 className="edunova-edunova-edunova-note-title">
                       Database Management System
                   </h4>

                   <p className="edunova-edunova-edunova-note-desc">
                       Organized DBMS notes with diagrams,
                       SQL examples and important university topics.
                   </p>

                   <a href="#" className="edunova-edunova-edunova-note-btn">
                       Explore Notes
                       <i className="fa fa-arrow-right"></i>
                   </a>

               </div>

           </div>

                       {/*  CARD 2  */}

           <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.2s">

               <div className="edunova-edunova-edunova-note-card">

                    <div className="edunova-edunova-edunova-note-video">
                        <video
                            className="edunova-edunova-edunova-edunova-edunova-edunova-note-video-media"
                            autoplay
                            muted
                            loop
                            playsinline
                            preload="metadata"
                            disablePictureInPicture
                            controlsList="nofullscreen nodownload noremoteplayback">
                            <source src="videos/os.mp4" type="video/mp4" />
                        </video>
                    </div>

                   <h4 className="edunova-edunova-edunova-note-title">
                       Operating System
                   </h4>

                   <p className="edunova-edunova-edunova-note-desc">
                       Learn operating system concepts with simplified
                       explanations, diagrams and exam-focused notes.
                   </p>

                   <a href="#" className="edunova-edunova-edunova-note-btn">
                       Explore Notes
                       <i className="fa fa-arrow-right"></i>
                   </a>

               </div>

           </div>


           {/*  CARD 3  */}

           <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">

               <div className="edunova-edunova-edunova-note-card">

                    <div className="edunova-edunova-edunova-note-video">
                        <video
                            className="edunova-edunova-edunova-edunova-edunova-edunova-note-video-media"
                            autoplay
                            muted
                            loop
                            playsinline
                            preload="metadata"
                            disablePictureInPicture
                            controlsList="nofullscreen nodownload noremoteplayback">
                            <source src="videos/DLF.mp4" type="video/mp4" />
                        </video>
                    </div>

                   <h4 className="edunova-edunova-edunova-note-title">
                       Digital Logic Fundamentals
                   </h4>

                   <p className="edunova-edunova-edunova-note-desc">
                       Understand logic gates, number systems and digital
                       circuits through easy handwritten notes.
                   </p>

                   <a href="#" className="edunova-edunova-edunova-note-btn">
                       Explore Notes
                       <i className="fa fa-arrow-right"></i>
                   </a>

               </div>

           </div>

      </div>

  </div>
  {/*  Courses End  */}
        </>
    );
};

export default CoursesSection;