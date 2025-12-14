// import React, { useState } from "react";

// // List of items to display
// const items = [
//   { id: 1, category: "cat", img: "images/item9.jpg" },
//   { id: 2, category: "dog", img: "images/item10.jpg" },
//   { id: 3, category: "dog", img: "images/item11.jpg" },
//   { id: 4, category: "cat", img: "images/item12.jpg" },
//   { id: 5, category: "bird", img: "images/item13.jpg" },
//   { id: 6, category: "bird", img: "images/item14.jpg" },
//   { id: 7, category: "dog", img: "images/item15.jpg" },
//   { id: 8, category: "cat", img: "images/item16.jpg" },
// ];

// export default function Food() {
//   const [filter, setFilter] = useState("*");

//   // Filter items based on selected category
//   const filteredItems =
//     filter === "*" ? items : items.filter((item) => item.category === filter);

//   return (
//     <section id="foodies" className="my-5">
//       <div className="container my-5 py-5">
//         {/* Header with filter buttons */}
//         <div className="section-header d-md-flex justify-content-between align-items-center mb-4">
//           <h2 className="display-4 fw-bold">Pet Foodies</h2>

//           <div className="mb-3 mb-md-0">
//             {["*", "cat", "dog", "bird"].map((cat) => (
//               <button
//                 key={cat}
//                 className={`btn btn-outline-dark me-2 ${
//                   filter === cat ? "active" : ""
//                 }`}
//                 onClick={() => setFilter(cat)}
//               >
//                 {cat === "*" ? "ALL" : cat.toUpperCase()}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Grid of filtered items */}
//         <div className="row">
//           {filteredItems.map((item) => (
//             <div key={item.id} className="col-md-4 col-lg-3 mb-4">
//               <div className="card h-100 shadow-sm rounded-4">
//                 <img
//                   src={item.img}
//                   className="img-fluid rounded-top-4"
//                   alt={`Pet food for ${item.category}`}
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Pet Food ({item.category})</h5>
//                   <div className="text-warning mb-2">⭐⭐⭐⭐⭐ 5.0</div>
//                   <h5 className="text-primary">$18.00</h5>
//                   <div className="d-flex mt-3">
//                     <button className="btn btn-dark me-2">Add to Cart</button>
//                     <button className="btn btn-outline-secondary">❤️</button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function Food() {
//   const [data, setData] = useState([]);

//   // useEffect(() => {

//   //   axios.get("http://localhost:8088/category/Fetch").then((res) => {
//   //     if (res.data.status) {
//   //       setData(res.data.data);
//   //     }
//   //   });
//   // }, []);
//   useEffect(() => {
//   axios.get("http://localhost:8088/cat/Fetch?category=food")  // 🛠️ added query param
//     .then(res => {
//       if (res.data.status) {
//         setData(res.data.data);
//       }
//     })
//     .catch(err => {
//       console.error("Error fetching product data", err);
//     });
// }, []);


//   // ✅ Filter only "food" category items
//   const foodItems = data.filter(item => item.category?.toLowerCase() === 'food');

//   return (
//     <section className="my-5 overflow-hidden">
//       <div className="container pb-5">
//         <h2 className="text-center mb-4">Food Items</h2>

//         {foodItems.length === 0 ? (
//           <h3 className="text-center text-muted">No food items found.</h3>
//         ) : (
//           <div className="row">
//             {foodItems.map((item, index) => (
//               <div className="col-md-4 mb-4" key={index}>
//                 <div className="card h-100">
//                   <img
//                     src={`http://localhost:8088/assets/upload/${item.pic}`}
//                     className="card-img-top"
//                     alt={item.name}
//                     style={{ height: '250px', objectFit: 'cover' }}
//                   />
//                   <div className="card-body">
//                     <h5 className="card-title">{item.name}</h5>
//                     <p className="card-text">₹{item.price}</p>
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

// export default Food;
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// export default function Food() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8088/cat/Fetch?category=food")
//       .then((res) => {
//         if (res.data.status) {
//           setData(res.data.data);
//         }
//       })
//       .catch((err) => console.error("Error fetching product data", err));
//   }, []);

//   return (
//     <section id="foodies" className="my-5">
//       <div className="container my-5 py-5">
//         <div className="section-header d-md-flex justify-content-between align-items-center mb-4">
//           <h2 className="display-4 fw-bold">Pet Foodies</h2>
//         </div>

//         <div className="row">
//           {data.length === 0 ? (
//             <h4 className="text-muted text-center">No food items available.</h4>
//           ) : (
//             data.map((item, index) => (
//               <div key={index} className="col-md-4 col-lg-3 mb-4">
//                 <div className="card h-100 shadow-sm rounded-4">
//                   <img
//                     src={`http://localhost:8088/assets/upload/${item.pic}`}
//                     className="img-fluid rounded-top-4"
//                     alt={item.name}
//                     style={{ height: '200px', objectFit: 'cover' }}
//                   />
//                   <div className="card-body">
//                     {/* <h5 className="card-title">Pet Food ({item.category})</h5> */}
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
//             ))
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Shop() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8088/cat/Fetch?category=food")
      .then((res) => {
        if (res.data.status) {
          setData(res.data.data);
        }
      })
      .catch((err) => console.error("Error fetching product data", err));
  }, []);

  return (
    <>
      {/* 🔻 Clearance Sale Banner */}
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

      {/* 🔻 Category Icons */}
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

      {/* 🔻 Pet Food Section */}
      <section id="foodies" className="my-5">
        <div className="container my-5 py-5">
          <div className="section-header d-md-flex justify-content-between align-items-center mb-4">
            <h2 className="display-4 fw-bold">Pet Foodies</h2>
          </div>

          <div className="row">
            {data.length === 0 ? (
              <h4 className="text-muted text-center">No food items available.</h4>
            ) : (
              data.map((item, index) => (
                <div key={index} className="col-md-4 col-lg-3 mb-4">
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
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

