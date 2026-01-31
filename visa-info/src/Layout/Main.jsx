// import React from 'react'
// import { Outlet } from 'react-router-dom'
// import Navbar from '../shared/navbar/Navbar'
// import Footer from '../shared/footer/Footer'

// export default function Main() {
//   return (
//     <div>
//       <Navbar />
//       <Outlet />
//       <Footer />
//     </div>
//   )
// }
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../shared/navbar/Navbar";
import Footer from "../shared/footer/Footer";

export default function Main() {


  return (
    <div>
      {/* Navbar টা শুধুমাত্র scroll করলে দেখাবে */}
      
        <Navbar />
      

      <Outlet />
      <Footer />
    </div>
  );
}
