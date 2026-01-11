import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() { 
  return (
    <div>
  
<Navbar bg="light" className="shadow-sm">
  <Container className="d-flex align-items-center gap-2">
    <img
      alt="TeamDesk logo"
      src="https://static.vecteezy.com/system/resources/previews/014/810/988/original/user-friendly-line-icon-vector.jpg"
      width="40"
      height="40"
      className="rounded"
    />
    <span className="fw-semibold fs-4 text-primary">
      TeamDesk
    </span>
  </Container>
</Navbar>



    </div>
  )
}

export default Header