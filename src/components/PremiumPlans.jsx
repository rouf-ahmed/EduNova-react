import React from 'react';

const PremiumPlans = () => {
    return (
        <>
            {/*  Premium Plans Heading Start  */}
    <div id="premium" className="container py-5">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="edunova-edunova-edunova-section-title bg-white text-center px-3">PREMIUM PLANS</h6>
            <h1 className="mb-5" style={{ color: "#2563EB" }}>Choose a Plan That Fits You Best</h1>
        </div>
    </div>
    {/*  Premium Plans Heading End  */}


    {/*  Banner-2 Start  */}
    <section className="pb-5" style={{ background: "url('img/Banner-3.png')" }}>
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="edunova-edunova-edunova-feature-card h-100 p-3 mx-auto" style={{ maxWidth: "420px", background: "linear-gradient(180deg, rgba(37,99,235,0.12) 0%, rgba(255,255,255,0.08) 100%)", backdropFilter: "blur(12px)", borderRadius: "22px", border: "1px solid rgba(255,255,255,0.12)", transition: ".5s" }}>
                        <div className="d-flex align-items-center" style={{ marginBottom: "4px" }}>
                            <div className="icon-wrapper" style={{ width: "56px", height: "56px", borderRadius: "14px", background: "rgba(238,244,255,0.12)", border: "1px solid rgba(37,99,235,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                                <i className="fas fa-location-arrow" style={{ fontSize: "20px", color: "#2563EB" }}></i>
                            </div>
                            <div className="ms-3">
                                <h5 className="text-white fw-bold mb-0" style={{ fontSize: "18px" }}>Basic</h5>
                                <p className="text-white-50 mb-0" style={{ fontSize: "12px" }}>Great for getting started</p>
                            </div>
                        </div>
                        <h3 className="text-white fw-bold mb-0" style={{ fontSize: "22px", marginTop: "20px" }}>₹49 <span style={{ fontSize: "12px", fontWeight: "400", color: "rgba(255,255,255,0.6)" }}>/ month</span></h3>
                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: "10px", marginBottom: "10px" }}></div>
                        <ul className="list-unstyled text-start mb-0" style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Premium Notes</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Previous Year Questions</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> PDF Downloads</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Regular Updates</li>
                            <li><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Basic Support</li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="edunova-edunova-edunova-feature-card h-100 p-3 mx-auto" style={{ maxWidth: "420px", background: "linear-gradient(180deg, rgba(37,99,235,0.12) 0%, rgba(255,255,255,0.08) 100%)", backdropFilter: "blur(12px)", borderRadius: "22px", border: "1px solid rgba(255,255,255,0.12)", transition: ".5s" }}>
                        <div className="d-flex align-items-center" style={{ marginBottom: "4px" }}>
                            <div className="icon-wrapper" style={{ width: "56px", height: "56px", borderRadius: "14px", background: "rgba(238,244,255,0.12)", border: "1px solid rgba(37,99,235,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                                <i className="fas fa-gem" style={{ fontSize: "20px", color: "#2563EB" }}></i>
                            </div>
                            <div className="ms-3">
                                <h5 className="text-white fw-bold mb-0" style={{ fontSize: "18px" }}>Pro</h5>
                                <p className="text-white-50 mb-0" style={{ fontSize: "12px" }}>Best for serious learners</p>
                            </div>
                        </div>
                        <h3 className="text-white fw-bold mb-0" style={{ fontSize: "22px", marginTop: "20px" }}>₹99 <span style={{ fontSize: "12px", fontWeight: "400", color: "rgba(255,255,255,0.6)" }}>/ month</span></h3>
                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: "10px", marginBottom: "10px" }}></div>
                        <ul className="list-unstyled text-start mb-0" style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Everything in Basic</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Unlimited Premium Notes</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> PYQs with Solutions</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> One-click PDF Downloads</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Priority Support</li>
                            <li><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Multi-device Access</li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="edunova-edunova-edunova-feature-card h-100 p-3 mx-auto" style={{ maxWidth: "420px", background: "linear-gradient(180deg, rgba(37,99,235,0.12) 0%, rgba(255,255,255,0.08) 100%)", backdropFilter: "blur(12px)", borderRadius: "22px", border: "1px solid rgba(255,255,255,0.12)", transition: ".5s" }}>
                        <div className="d-flex align-items-center" style={{ marginBottom: "4px" }}>
                            <div className="icon-wrapper" style={{ width: "56px", height: "56px", borderRadius: "14px", background: "rgba(255,78,75,0.15)", border: "1px solid rgba(255,78,75,0.30)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                                <i className="fas fa-crown" style={{ fontSize: "20px", color: "#FF4E4B" }}></i>
                            </div>
                            <div className="ms-3">
                                <h5 className="text-white fw-bold mb-0" style={{ fontSize: "18px" }}>Elite</h5>
                                <p className="text-white-50 mb-0" style={{ fontSize: "12px" }}>Advanced Preparation</p>
                            </div>
                        </div>
                        <h3 className="text-white fw-bold mb-0" style={{ fontSize: "22px", marginTop: "20px" }}>₹199 <span style={{ fontSize: "12px", fontWeight: "400", color: "rgba(255,255,255,0.6)" }}>/ month</span></h3>
                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: "10px", marginBottom: "10px" }}></div>
                        <ul className="list-unstyled text-start mb-0" style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Everything in Pro</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Exclusive Topper Notes</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Early Access</li>
                            <li className="mb-1"><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> Personalized Learning</li>
                            <li><span style={{ color: "#22C55E", marginRight: "3px" }}>✔</span> 24/7 Priority Support</li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 d-flex align-items-center wow fadeInUp" data-wow-delay="0.7s">
                    <div>
                        <h2 className="text-white fw-bold mb-3" style={{ fontSize: "28px", lineHeight: "1.2" }}>Learn Smarter.<br />Score Better.</h2>
                        <p className="mb-4" style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: "1.6" }}>Get unlimited access to premium handwritten notes, previous year question papers, important topics, PDF downloads, and regular updates — all in one plan.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*  Banner-2 End  */}
        </>
    );
};

export default PremiumPlans;