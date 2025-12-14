import { Link } from "react-router-dom";
function Footer() {
  return (
   <>
   <section id="insta" class="my-5">
    <div class="row g-0 py-5">
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta1.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta2.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta3.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta4.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta5.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
      <div class="col instagram-item  text-center position-relative">
        <div class="icon-overlay d-flex justify-content-center position-absolute">
          <iconify-icon class="text-white" icon="la:instagram"></iconify-icon>
        </div>
        <a href="#">
          <img src="images/insta6.jpg" alt="insta-img" class="img-fluid rounded-3"/>
        </a>
      </div>
    </div>
  </section>
   <footer id="footer" className="my-5">
    <div className="container py-5 my-5">
      <div className="row">

        <div className ="col-md-3">
          <div className="footer-menu">
            <img src="images/logo.png" alt="logo"/>
            <p className="blog-paragraph fs-6 mt-3">Subscribe to our newsletter to get updates about our grand offers.</p>
            <div className="social-links">
              <ul className="d-flex list-unstyled gap-2">
                <li className="social">
                  <a href="#">
                    <iconifyIcon className="social-icon" icon="ri:facebook-fill"></iconifyIcon>
                  </a>
                </li>
                <li class="social">
                  <a href="#">
                    <iconifyIcon className="social-icon" icon="ri:twitter-fill"></iconifyIcon>
                  </a>
                </li>
                <li class="social">
                  <a href="#">
                    <iconifyIcon className="social-icon" icon="ri:pinterest-fill"></iconifyIcon>
                  </a>
                </li>
                <li class="social">
                  <a href="#">
                    <iconifyIcon className="social-icon" icon="ri:instagram-fill"></iconifyIcon>
                  </a>
                </li>
                <li class="social">
                  <a href="#">
                    <iconifyIcon className="social-icon" icon="ri:youtube-fill"></iconifyIcon>
                  </a>
                </li>

              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="footer-menu">
            <h3>Quick Links</h3>
            <ul className="menu-list list-unstyled">
              <li className="menu-item">
                <a href="#" className="nav-link"><Link to="/"> Home</Link></a>
              </li>
              <li class="menu-item">
                <a href="#" className="nav-link"><Link to="/blog"> Blog</Link> </a>
              </li>
              
              <li class="menu-item">
                <a href="#" className="nav-link"><Link to="/service"> Services</Link></a>
              </li>
              <li class="menu-item">
                <a href="#" className="nav-link"><Link to="/shop"> Shop</Link></a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md-3">
          <div className="footer-menu">
            <h3>Help Center</h3>
              <ul className="menu-list list-unstyled">
                <li className="menu-item">
                  <a href="#" className="nav-link"></a>
                </li>
                <li className="menu-item">
                  <a href="#" className="nav-link"></a>
                </li>
                <li class="menu-item">
                  <a href="#" className="nav-link">Returns & Refunds</a>
                </li>
                <li class="menu-item">
                  <a href="#" className="nav-link">Checkout</a>
                </li>
                <li class="menu-item">
                  <a href="#" className="nav-link">Delivery Information</a>
                </li>
              </ul>
          </div>
        </div>
        <div className="col-md-3">
          <div>
            <h3>Our Newsletter</h3>
            <p className="blog-paragraph fs-6">Subscribe to our newsletter to get updates about our grand offers.</p>
            <div className="search-bar border rounded-pill border-dark-subtle px-2">
              <form className="text-center d-flex align-items-center" action="" method="">
                <input type="text" className="form-control border-0 bg-transparent" placeholder="Enter your email here" />
                <iconifyIcon className="send-icon" icon="tabler:location-filled"></iconifyIcon>
              </form>
            </div>
          </div>
        </div>

      </div>
  </div>
  </footer>
  <div id="footer-bottom">
    <div className="container">
      <hr className="m-0"/>
      <div className="row mt-3">
        <div className="col-md-6 copyright">
          <p className="secondary-font">© 2025 Waggy. All rights reserved.</p>
        </div>
        <div className="col-md-6 text-md-end">
          <p className="secondary-font">THANKS FOR VISTING OUR WEBSITE❤️....may you have fun to shop here<a href="https://templatesjungle.com/" target="_blank"
              className="text-decoration-underline fw-bold text-black-50"> Jungle</a> Distributed by <a href="https://themewagon.com/" target="_blank"
              className="text-decoration-underline fw-bold text-black-50"> Wagon</a></p>
        </div>
      </div>
    </div>
  </div>
   
   </>
  );
}

export default Footer;
