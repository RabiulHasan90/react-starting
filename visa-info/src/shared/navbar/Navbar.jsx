
 import { Link } from "react-router-dom"
import { Link as ScrollLink } from 'react-scroll';



export default function Navbar() {
 
  const navOptions = <>
        <li>
  <ScrollLink 
      to="home" 
      smooth={true} 
      duration={500} 
      className="cursor-pointer"
  >
   Home
  </ScrollLink>
</li>
    <li>
  <ScrollLink 
      to="services" 
      smooth={true} 
      duration={500} 
      className="cursor-pointer"
  >
    Services
  </ScrollLink>
</li>

   
   </>
  return (
  <div className="navbar fixed z-50 bg-black bg-opacity-70">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      </div>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
       {navOptions}
      </ul>
    </div>

    {/* Brand Name */}
    <h1 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent 
                   bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 
                   drop-shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
      Evan Eyan Fabrics
    </h1>
  </div>

  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {navOptions}
    </ul>
  </div>

  <div className="navbar-end">
    <Link
      to="/auth/signin"
      className="px-5 py-2 rounded-lg bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 text-gray-800 font-semibold 
                 shadow-[inset_1px_1px_4px_rgba(255,255,255,0.7),inset_-2px_-2px_6px_rgba(0,0,0,0.2),2px_2px_8px_rgba(0,0,0,0.4)] 
                 hover:scale-105 hover:shadow-[0_0_12px_rgba(192,192,192,0.9)] transition-all duration-300"
    >
      Sign In
    </Link>
  </div>
</div>

  )
}
