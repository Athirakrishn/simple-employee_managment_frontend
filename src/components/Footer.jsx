import React from 'react'
import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <div>
      <footer className="bg-light text-dark py-4 mt-auto border-top">
  <Container>
    <div className="row align-items-center">
      
      <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
        <span className="fw-semibold fs-5 text-primary">
          TeamDesk
        </span>
        <p className="mb-0 small text-muted">
          Employee Management System
        </p>
      </div>

      <div className="col-md-6 text-center text-md-end">
        <a href="#" className="text-decoration-none text-muted me-3">
          Privacy Policy
        </a>
        <a href="#" className="text-decoration-none text-muted me-3">
          Terms
        </a>
        <a href="#" className="text-decoration-none text-muted">
          Contact
        </a>
      </div>

      <div className="col-12 text-center mt-3">
        <small className="text-muted">
          © {new Date().getFullYear()} TeamDesk. All rights reserved.
        </small>
      </div>

    </div>
  </Container>
</footer>


    </div>
  )
}

export default Footer