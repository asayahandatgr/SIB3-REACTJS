import React from 'react'
import {NavLink} from 'react-router-dom'

const Header = () => {
  return (
    <>
        {/* Header */}
      <div className="container" id="home">
    <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
      <a href="/" className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none">
        <i className="fa-solid fa-leaf fa-2xl" style={{color: "blue"}}></i>
        <span className="ms-2 fs-4">Leafnature</span>
      </a>

      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <NavLink to={"/"} className="nav-link px-2 ">Home</NavLink>
        <NavLink to={"/product"} className="nav-link px-2 ">Product</NavLink>
        <NavLink to={"/team"} className="nav-link px-2 ">Team</NavLink>
        <NavLink to={"/contact"} className="nav-link px-2 ">Contact</NavLink>
      </ul>

      <div className="col-md-3 text-end">
        <NavLink to={"/login"}>
        <button type="button" className="btn btn-outline-primary me-2">Login</button>
        </NavLink>
        <NavLink to={"/register"}>
        <button type="button" className="btn btn-primary">Register</button>
        </NavLink>
      </div>
    </header>
  </div>
    </>
  )
}

export default Header