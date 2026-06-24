import React from 'react'
import {Navbar,Nav, Container} from 'react-bootstrap'
import Rute from '../router'
import { Link } from 'react-router-dom'
function Header({children}) {
  return (
    <>
    <Navbar expand="md" className='bg-body-tertiary'>
        <Container>
            <Navbar.Brand>ARTIKEL</Navbar.Brand>
            <Navbar.Toggle aria-controls='navbar-nav'/>
            <Navbar.Collapse id='navbar-nav'>
                <Nav className='ms-auto'>
                    <Nav.Link as={Link} to="/">Home</Nav.Link>
                    <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
    <Container>
        <Rute>
            {children}
        </Rute>
    </Container>
    </>
  )
}

export default Header