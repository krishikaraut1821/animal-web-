// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';

// export default function Clothes() {
//   return (
//     <section id="clothing" className="my-5 overflow-hidden">
//       <div className="container pb-5">
//         <div className="section-header d-md-flex justify-content-between align-items-center mb-3">
//           <h2 className="display-3 fw-normal">Pet Clothing</h2>
//           <div>
//             <a href="#" className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1">
//               Shop Now
//               <svg width="24" height="24" viewBox="0 0 24 24" className="mb-1">
//                 <use xlinkHref="#arrow-right" />
//               </svg>
//             </a>
//           </div>
//         </div>

//         <Swiper
//           modules={[Navigation]}
//           navigation
//           spaceBetween={20}
//           slidesPerView={3}
//           breakpoints={{
//             0: { slidesPerView: 1 },
//             768: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//         >
//           {[1, 2, 3, 4, 5, 6].map((i) => (
//             <SwiperSlide key={i}>
//               <div className="card position-relative">
//                 <a href="single-product.html">
//                   <img src={`images/item${i}.jpg`} className="img-fluid rounded-4" alt="Product" />
//                 </a>
//                 <div className="card-body p-0">
//                   <a href="single-product.html">
//                     <h3 className="card-title pt-4 m-0">Grey hoodie</h3>
//                   </a>
//                   <div className="card-text">
//                     <span className="rating secondary-font text-primary">★★★★★ 5.0</span>
//                     <h3 className="secondary-font text-primary">$18.00</h3>
//                     <div className="d-flex flex-wrap mt-3">
//                       <a href="#" className="btn-cart me-3 px-4 pt-3 pb-3">
//                         <h5 className="text-uppercase m-0">Add to Cart</h5>
//                       </a>
//                       <a href="#" className="btn-wishlist px-4 pt-3">
//                         ❤️
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }
// import React, { useEffect, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import axios from 'axios';

// export default function Clothes() {
//   const [items, setItems] = useState([]);

//   // useEffect(() => {
//   //   axios.get('http://localhost:8088/cat/Fetch')  // adjust if route is /clothes/Fetch
//   //     .then((res) => {
//   //       if (res.data.status) {
//   //         setItems(res.data.data);
//   //       }
//   //     })
//   //     .catch((err) => console.log(err));
//   // }, []);
// //   useEffect(() => {
// //   axios.get('http://localhost:8088/cat/Fetch')  // your backend route
// //     .then((res) => {
// //       if (res.data.status) {
// //         // ✅ Filter only clothes items here
// //         const clothesOnly = res.data.data.filter(item => item.category?.toLowerCase() === 'clothes');
// //         setItems(clothesOnly);
// //       }
// //     })
// //     .catch((err) => console.log(err));
// // }, []);
// useEffect(() => {
//   axios.get("http://localhost:8088/cat/Fetch?category=clothes")  // 🛠️ added query param
//     .then((res) => {
//       if (res.data.status) {
//         setItems(res.data.data);
//       }
//     })
//     .catch((err) => console.log(err));
// }, []);


//   return (
//     <section id="clothing" className="my-5 overflow-hidden">
//       <div className="container pb-5">
//         <div className="section-header d-md-flex justify-content-between align-items-center mb-3">
//           <h2 className="display-3 fw-normal">Pet Clothing</h2>
//         </div>

//         <Swiper
//           modules={[Navigation]}
//           navigation
//           spaceBetween={20}
//           slidesPerView={3}
//           breakpoints={{
//             0: { slidesPerView: 1 },
//             768: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//         >
//           {items.map((item, i) => (
//             <SwiperSlide key={i}>
//               <div className="card position-relative">
//                 <img src={`http://localhost:8088/assets/upload/${item.pic}`}
//                   className="img-fluid rounded-4"
//                   alt={item.name}
//                 />
//                 <div className="card-body p-0">
//                   <h3 className="card-title pt-4 m-0">{item.name}</h3>
//                   <div className="card-text">
//                     <h3 className="secondary-font text-primary">₹{item.price}</h3>
//                     <div className="d-flex flex-wrap mt-3">
//                       <a className="btn-cart me-3 px-4 pt-3 pb-3">
//                         <h5 className="text-uppercase m-0">Add to Cart</h5>
//                       </a>
//                       <a  className="btn-wishlist px-4 pt-3">❤️</a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }










// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// export default function Clothes() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8088/cat/Fetch?category=clothes")
//       .then((res) => {
//         if (res.data.status) {
//           setItems(res.data.data);
//         }
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return (
    
//     <section id="clothing" className="my-5 overflow-hidden">
//       <div className="container pb-5">
//         <div className="section-header text-center mb-4">
//           <h2 className="display-4 fw-bold">Pet Clothing</h2>
//         </div>

//         {items.length === 0 ? (
//           <h3 className="text-center text-muted">No clothing items found.</h3>
//         ) : (
//           <div className="row">
//             {items.map((item, index) => (
//               <div className="col-md-4 col-lg-3 mb-4" key={index}>
//                 <div className="card h-100 shadow-sm rounded-4">
//                   <img
//                     src={`http://localhost:8088/assets/upload/${item.pic}`}
//                     className="card-img-top rounded-top-4"
//                     alt={item.name}
//                     style={{ height: '250px', objectFit: 'cover' }}
//                   />
//                   <div className="card-body">
//                     <h5 className="card-title">{item.name}</h5>
//                     <div className="text-warning mb-2">⭐⭐⭐⭐⭐ 5.0</div>
//                     <h5 className="text-primary">₹{item.price}</h5>
//                     <div className="d-flex mt-3">
//                       <button className="btn btn-dark me-2">Add to Cart</button>
//                       <button className="btn btn-outline-secondary">❤️</button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
import { useEffect, useState } from 'react';
import axios from 'axios';

function Shop() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8088/cat/Fetch?category=clothes")
      .then((res) => {
        if (res.data.status) {
          setData(res.data.data);
        }
      })
      .catch((err) => console.error("Error fetching clothes data", err));
  }, []);

  return (
    <>
      {/* Clearance Sale Banner */}
      <section id="banner-2" className="my-3" style={{ background: "#F9F3EC" }}>
        <div className="container">
          <div className="row flex-row-reverse banner-content align-items-center">
            <div className="img-wrapper col-12 col-md-6">
              <img src="images/banner-img2.png" className="img-fluid" alt="Banner" />
            </div>
            <div className="content-wrapper col-12 offset-md-1 col-md-5 p-5">
              <div className="secondary-font text-primary text-uppercase mb-3 fs-4">Upto 40% off</div>
              <h2 className="banner-title display-1 fw-normal">Clearance sale !!!</h2>
              <a href="#" className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1">
                Shop Now
                <svg width="24" height="24" viewBox="0 0 24 24" className="mb-1">
                  <use xlinkHref="#arrow-right"></use>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Category Icons */}
      <section id="categories">
        <div className="container my-3 py-5">
          <div className="row my-5">
            {[
              { icon: "ph:bowl-food", label: "Foodies" },
              { icon: "ph:bird", label: "Bird Shop" },
              { icon: "ph:dog", label: "Dog Shop" },
              { icon: "ph:fish", label: "Fish Shop" },
              { icon: "ph:cat", label: "Cat Shop" },
            ].map((cat, i) => (
              <div className="col text-center" key={i}>
                <a href="#" className="categories-item">
                  <iconify-icon className="category-icon" icon={cat.icon}></iconify-icon>
                  <h5>{cat.label}</h5>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clothes Listing */}
      <section id="clothing" className="my-5 overflow-hidden">
        <div className="container pb-5">
            <h2 className="display-4 fw-bold">Pet Clothes</h2>

          {data.length === 0 ? (
            <h4 className="text-muted text-center">No clothes items available.</h4>
          ) : (
            <div className="row">
              {data.map((item, index) => (
                <div className="col-md-4 col-lg-3 mb-4" key={index}>
                  <div className="card h-100 shadow-sm rounded-4">
                    <img
                      src={`http://localhost:8088/assets/upload/${item.pic}`}
                      className="img-fluid rounded-top-4"
                      alt={item.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{item.name}</h5>
                      <div className="text-warning mb-2">⭐⭐⭐⭐⭐ 5.0</div>
                      <h5 className="text-primary">₹{item.price}</h5>
                      <div className="d-flex mt-3">
                        <button className="btn btn-dark me-2">Add to Cart</button>
                        <button className="btn btn-outline-secondary">❤️</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Shop;
