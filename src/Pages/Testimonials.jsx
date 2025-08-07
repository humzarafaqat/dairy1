import React from 'react'

function Testimonials() {
  return (
    <div>
     <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '500px'}} >
                <p className="section-title bg-white text-center text-primary px-3">Testimonial</p>
                <h1 className="mb-5">What People Say About Our Dairy Farm</h1>
            </div>
            <div className="row g-5 align-items-center">
                <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="testimonial-img">
                        <img className="img-fluid animated pulse infinite" src="assets/img/testimonial-1.jpg" alt="" />
                        <img className="img-fluid animated pulse infinite" src="assets/img/testimonial-2.jpg" alt="" />
                        <img className="img-fluid animated pulse infinite" src="assets/img/testimonial-3.jpg" alt="" />
                        <img className="img-fluid animated pulse infinite" src="assets/img/testimonial-4.jpg" alt="" />
                    </div>
                </div>
                <div className="col-lg-7 wow fadeInUp" data-wow-delay="0.5s">
                    <div style={{ border: '2px solid #999', padding: '20px', borderRadius: '10px' }}>
                        <div className="testimonial-item row">
                            <div className="col-lg-4" >
                                <img className="img-fluid mb-3" src="assets/img/testimonial-1.jpg" alt="" />
                            </div>
                            <div className="col-lg-8">
                                <p style={{ font : '16px' }}>Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.</p>
                                <h5>Client Name</h5>
                                <span className="text-primary">Profession</span>
                            </div>
                        </div>
                        <div className="testimonial-item row">
                             <div className="col-lg-4" >
                                <img className="img-fluid mb-3" src="assets/img/testimonial-2.jpg" alt="" />
                            </div>
                            <div className="col-lg-8">
                                <p  style={{ font : '16px' }}>Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.</p>
                                <h5>Client Name</h5>
                                <span className="text-primary">Profession</span>
                            </div>
                        </div>
                        <div className="testimonial-item row">
                            <div className="col-lg-4" >
                                <img className="img-fluid mb-3" src="assets/img/testimonial-3.jpg" alt="" />
                            </div>
                            <div className="col-lg-8">
                                <p  style={{ font : '16px' }} >Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.</p>
                                <h5>Client Name</h5>
                                <span className="text-primary">Profession</span>
                            </div>
                        </div>
                        <div className="testimonial-item row">
                             <div className="col-lg-4" >
                                <img className="img-fluid mb-3" src="assets/img/testimonial-4.jpg" alt="" />
                            </div>
                            <div className="col-lg-8">
                                <p  style={{ fontSize  : '16px !important' }} >Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.</p>
                                <h5>Client Name</h5>
                                <span className="text-primary">Profession</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Testimonials
