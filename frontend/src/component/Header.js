
// export default Header;
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Mainheader from './Mainheader.js';
import Auth from "./subcomponent/Auth.js";

function Header() {
  const [Head, setHead] = useState();
  const [email, setEmail] = useState("");
  // const [number, setnumber] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  function handleCategoryChange(e) {
    const selectedCategory = e.target.value;
    if (selectedCategory !== "") {
      navigate("/" + selectedCategory);
    }
  }

  useEffect(() => {
    if (localStorage.getItem("Token") != null) {
      setHead(
        <>
          <li className="nav-item">
            <a className="nav-link"><Link to="/logout"> logout</Link></a>
          </li>
        </>
      );
      setEmail(localStorage.getItem("Email"));
      // setnumber(localStorage.getItem("number"));
    } else {
      setHead(
        <>
          <li className="nav-item">
            <a className="nav-link"><Link to="/login"> login </Link></a>
          </li>
          <li className="nav-item">
            <a className="nav-link"><Link to="/register"> registration </Link></a>
          </li>
        </>
      );
    }
  }, [location]);

  return (
    <>
      <Auth />
      <header>
        <div className="container py-2">
          <div className="row py-4 pb-0 pb-sm-4 align-items-center">
            <div className="col-sm-4 col-lg-3 text-center text-sm-start">
              <div className="main-logo">
                <a href="index.html">
                  <img src="images/logo.png" alt="logo" className="img-fluid" />
                </a>
              </div>
            </div>

            <div className="col-sm-6 offset-sm-2 offset-md-0 col-lg-5 d-none d-lg-block">
              <div className="search-bar border rounded-2 px-3 border-dark-subtle">
                <form id="search-form" className="text-center d-flex align-items-center" action="" method="">
                  <input type="text" className="form-control border-0 bg-transparent" placeholder="Search for more than 10,000 products" />
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" />
                  </svg>
                </form>
              </div>
            </div>

            <div className="col-sm-8 col-lg-4 d-flex justify-content-end gap-5 align-items-center mt-4 mt-sm-0 justify-content-center justify-content-sm-end">
              {/* <div className="support-box text-end d-none d-xl-block">
                <span className="fs-6 secondary-font text-muted">Phone</span>
                <h5 className="mb-0">{number || "+91-XXXXXXXXXX"}</h5>
              </div> */}
              <div className="support-box text-end d-none d-xl-block">
                <span className="fs-6 secondary-font text-muted">Email</span>
                <h5 className="mb-0">{email || "waggy@gmail.com"}</h5>
              </div>
            </div>
          </div>
        </div>

        <div className="container-fluid">
          <hr className="m-0" />
        </div>

        <div className="container">
          <nav className="main-menu d-flex navbar navbar-expand-lg">
            <div className="d-flex d-lg-none align-items-end mt-3">
              <ul className="d-flex justify-content-end list-unstyled m-0">
                <li><a href="account.html" className="mx-3"><iconify-icon icon="healthicons:person" className="fs-4"></iconify-icon></a></li>
                <li><a href="wishlist.html" className="mx-3"><iconify-icon icon="mdi:heart" className="fs-4"></iconify-icon></a></li>
                <li><a href="#" className="mx-3" dataBsToggle="offcanvas" dataBsTarget="#offcanvasCart" ariaControls="offcanvasCart">
                  <iconify-icon icon="mdi:cart" className="fs-4 position-relative"></iconify-icon>
                </a></li>
                <li><a href="#" className="mx-3" dataBsToggle="offcanvas" dataBsTarget="#offcanvasSearch" ariaControls="offcanvasSearch">
                  <iconify-icon icon="tabler:search" className="fs-4"></iconify-icon>
                </a></li>
              </ul>
            </div>

            <button className="navbar-toggler" type="button" dataBsToggle="offcanvas" dataBsTarget="#offcanvasNavbar" ariaControls="offcanvasNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" ariaLabelledby="offcanvasNavbarLabel">
              <div className="offcanvas-header justify-content-center">
                <button type="button" className="btn-close" dataBsDismiss="offcanvas" ariaLabel="Close"></button>
              </div>

              <div className="offcanvas-body justify-content-between">
                <select onChange={handleCategoryChange} className="filter-categories border-0 mb-0 me-5">
                  <option value="">Shop by Category</option>
                  <option value="clothes">Clothes</option>
                  <option value="food">Food</option>
                  <option value="toy">Toy</option>
                </select>

                <ul className="navbar-nav menu-list list-unstyled d-flex gap-md-3 mb-0">
                  <li className="nav-item"><a className="nav-link"><Link to="/">Home</Link></a></li>

                  <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" role="button" id="shop" data-bs-toggle="dropdown" aria-expanded="false">Shop</a>
                    <ul className="dropdown-menu" aria-labelledby="pages">
                      <li><a className="dropdown-item"><Link to="/clothes">Clothes</Link></a></li>
                      <li><a className="dropdown-item"><Link to="/food">Food</Link></a></li>
                      <li><a href="#" className="dropdown-item">Single Product</a></li>
                    </ul>
                  </li>

                  <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" role="button" id="pages" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                    <ul className="dropdown-menu" aria-labelledby="pages">
                      <li><a className="dropdown-item"><Link to="/edit">Edit Details</Link></a></li>
                      <li><a className="dropdown-item"><Link to="/updatepassword">Update Password</Link></a></li>

                    </ul>
                  </li>

                  <li className="nav-item"><a className="nav-link"><Link to="/blog">Blog</Link></a></li>
                  <li className="nav-item"><a className="nav-link"><Link to="/service">Service</Link></a></li>

                  {localStorage.getItem("Status") === "1" && (
                    <li className="nav-item"><a className="nav-link"><Link to="/userdetails">Viewdetails</Link></a></li>
                  )}



                  {localStorage.getItem("Status") === "1" && (
                    <li className="nav-item"><a className="nav-link"><Link to="/upload">upload </Link></a></li>
                  )}

                  {Head}
                </ul>

                <div className="d-none d-lg-flex align-items-end">
                  <ul className="d-flex justify-content-end list-unstyled m-0">
                    <li><a href="#" className="mx-3"><iconify-icon icon="healthicons:person" className="fs-4"></iconify-icon></a></li>
                    <li><a href="#" className="mx-3"><iconify-icon icon="mdi:heart" className="fs-4"></iconify-icon></a></li>
                    <li><a href="#" className="mx-3" dataBsToggle="offcanvas" dataBsTarget="#offcanvasCart" ariaControls="offcanvasCart">
                      <iconify-icon icon="mdi:cart" className="fs-4 position-relative"></iconify-icon>
                    </a></li>
                  </ul>
                </div>

              </div>
            </div>
          </nav>
        </div>
      </header>
      <Mainheader />
    </>
  );
}

export default Header;
