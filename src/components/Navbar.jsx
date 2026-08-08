import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
            {/*  Navbar Start  */}
    <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
        <Link to="/" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
            <p className="m-0 fw-bold" style={{ fontSize: "25px" }}><img src="img/icon.jpeg" alt="" height="50px" />Edu<span
                    style={{ color: "#2563EB" }}>Nova</span></p>
        </Link>
        <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto me-lg-4 p-4 p-lg-0">
                <Link to="/" className="nav-item nav-link active">Home</Link>
                <Link to="/about" className="nav-item nav-link">About</Link>
                <Link to="/courses" className="nav-item nav-link">Courses</Link>
                <div className="nav-item dropdown">
                    <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                    <div className="dropdown-menu fade-down m-0">
                        <Link to="/team" className="dropdown-item">Our Team</Link>
                        <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
                    </div>
                </div>
                <Link to="/contact" className="nav-item nav-link">Contact</Link>

                <div className="nav-item nav-link d-flex align-items-center" style={{ cursor: 'pointer' }} title="User Profile (Coming Soon)">
                    <i className="fa fa-user-circle fs-5"></i>
                </div>
            </div>
        </div>
    </nav>
    {/*  Navbar End  */}
        </>
    );
};

export default Navbar;