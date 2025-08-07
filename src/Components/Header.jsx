import React from 'react'
import { Link  } from 'react-router-dom';


function Header() {
  return (
    <div> 
    
    
    <div className="container-fluid bg-dark px-0">
        <div className="row g-0 d-none d-lg-flex">
            <div className="col-lg-6 ps-5 text-start">
                <div className="h-100 d-inline-flex align-items-center text-light">
                    <span>Follow Us:</span>
       
            
                    <a className="btn btn-link text-light" href="/#"><i className="fab fa-linkedin-in"></i></a>

                </div>
            </div>
            <div className="col-lg-6 text-end">
                <div className="h-100 bg-secondary d-inline-flex align-items-center text-dark py-2 px-4">
                    <span className="me-2 fw-semi-bold"><i className="fa fa-phone-alt me-2"></i>Call Us:</span>
                    <span>+012 345 6789</span>
                </div>
            </div>
        </div>
    </div>
    


    
    <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top px-4 px-lg-5">
        <a href="index.html" className="navbar-brand d-flex align-items-center">
            <h1 className="m-0">Milky</h1>
        </a>
        <button type="button" className="navbar-toggler me-0" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto p-4 p-lg-0">
                <Link  to="/" className="nav-item nav-link active">Home</Link>
                <Link  to="/About" className="nav-item nav-link">About</Link>
                <Link  to="/Product" className="nav-item nav-link">Product</Link>
                <Link  to="/Contact" className="nav-item nav-link">Contact</Link>
                <Link  to="/Testimonials" className="nav-item nav-link">Testimonials</Link>
              
            </div>
            <div className="border-start ps-4 d-none d-lg-block">
                <button type="button" className="btn btn-sm p-0"><i className="fa fa-search"></i></button>
            </div>
        </div>
    </nav>
    

    </div>
  )
}

export default Header
