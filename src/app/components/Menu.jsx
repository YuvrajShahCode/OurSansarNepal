'use client';
import Link from "next/link";
import { useState } from "react";
import { TiThMenu } from "react-icons/ti";

export default function Menu() {
  const [openDropdown, setOpenDropdown] = useState(null); // track which dropdown is open

  return (
    <div className="px-16">
      {/* Mobile Menu Icon */}
      <li className="relative">
        <TiThMenu />
      </li>

      <ul className=" space-x-8 text-base items-center justify-between">
        <li>
          <Link href="/" className="text-black hover:text-sky-600 font-medium">
            Home
          </Link>
        </li>

       <ul className="flex space-x-8 text-base items-center justify-between">
        <li>
          <Link href="/" className="text-black hover:text-sky-600 font-medium">
          Working District's
          </Link>
        </li>  
        </ul>
         <li>
          <Link href="/blog" className="hover:text-sky-500 font-medium">
            Success Story 
          </Link>
        </li>

        {/* Our Team */}
        <li
          className="relative"
          onMouseEnter={() => setOpenDropdown("team")}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <span className="cursor-pointer hover:text-sky-500 font-medium">
            Our Team ▾
          </span>
          {openDropdown === "team" && (
            <ul className="absolute top-full left-0 mt-2 w-48 bg-white border shadow-lg rounded-md z-50">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Executive Committee
              </li>
              <li
                className="relative px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onMouseEnter={() => setOpenDropdown("branch")}
                onMouseLeave={() => setOpenDropdown("team")}
              >
                <span>Branch Team ▾</span>
                {openDropdown === "branch" && (
                  <ul className="absolute left-full top-0 mt-0 ml-1 w-40 bg-white border shadow-lg rounded-md z-50">
                    <li className="px-4 py-2 hover:bg-gray-100">Parsa</li>
                    <li className="px-4 py-2 hover:bg-gray-100">Dhanusha</li>
                    <li className="px-4 py-2 hover:bg-gray-100">Rautahat</li>
                  </ul>
                )}
              </li>
            </ul>
          )}
        </li>

        {/* Our Work */}
        <li
          className="relative"
          onMouseEnter={() => setOpenDropdown("work")}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <span className="cursor-pointer hover:text-sky-500 font-medium">
            Our Project ▾
          </span>
          {openDropdown === "work" && (
            <ul className="absolute top-full left-0 mt-2 w-44 bg-white border shadow-lg rounded-md z-50">
              <li>
                <Link
                  href="/education"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Runing Program
                </Link>
              </li>
              <li>
                <Link
                  href="/childrens-home"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Completed Program
                </Link>
              </li>
              <li>
              </li>
            </ul>
          )}
        </li>

 <li
          className="relative"
          onMouseEnter={() => setOpenDropdown("work")}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <span className="cursor-pointer hover:text-sky-500 font-medium">
            News ▾
          </span>
          {openDropdown === "work" && (
            <ul className="absolute top-full left-0 mt-2 w-44 bg-white border shadow-lg rounded-md z-50">
              <li>
                <Link
                  href="/education"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Vacancy
                </Link>
              </li>
              <li>
                <Link
                  href="/childrens-home"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Notice
                </Link>
              </li>
              <li>
              </li>
            </ul>
          )}
        </li>
         <li
          className="relative"
          onMouseEnter={() => setOpenDropdown("work")}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <span className="cursor-pointer hover:text-sky-500 font-medium">
            Gallery ▾
          </span>
          {openDropdown === "work" && (
            <ul className="absolute top-full left-0 mt-2 w-44 bg-white border shadow-lg rounded-md z-50">
              <li>
                <Link
                  href="/education"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Photos / Videos
                </Link>
              </li>
              <li>
                <Link
                  href="/childrens-home"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Media & Events
                </Link>
              </li>
              <li>
              </li>
            </ul>
          )}
        </li>
         <li>
          <Link href="/about-us" className="hover:text-sky-500 font-medium">
            Blogs 
          </Link>
        </li>
        <li>
          <Link href="/contact-us" className="hover:text-sky-500 font-medium">
            Contact Us
          </Link>
        </li>
      </ul>
    </div>
  );
}










// 'use client';
// import next from "next";
// import Link from "next/link";
// import Image from "next/image";
// import { use, useState } from "react";
// import { TiThMenu } from "react-icons/ti";

// export default function Menu(){
//      const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//     const [isMenuOpen, SetIsMenuOpen] = useState(false) // For Mobile version
//     return(
//         <div className="px-16 ">

//           <li className=" relative"
//           onClick={()=> setIsDropdownOpen(true)}
//           >
//             <TiThMenu />
//             </li>
            
//             <ul className=" space-x-8 text-base items-center justify-between">
//       <li>
//         <a href="/" className="text-sky-500 hover:text-sky-600 font-medium">Home</a>
//       </li>
//       <li className=" relative"
//         onMouseEnter={() => setIsDropdownOpen(true)}
//         onMouseLeave={() => setIsDropdownOpen(false)}
//       >
//         <span>Our Team ▾</span>
//         {isDropdownOpen &&(
//           <ul>
//                     <li>
//                         Executive Commitee
//                     </li>
//                     <li className="relative"
//                     onMouseEnter={()=> setIsDropdownOpen(true)}
//                     onMouseLeave={()=> setIsDropdownOpen(false)}>
//                       <span>
//                         Branch Member ▾
//                       </span>
//                       {isDropdownOpen &&(
//                         <ul>
//                           <li>
//                             Parsha
//                           </li>
//                           <li>
//                             Dhanusha
//                           </li>
//                           <li>
//                             Rautahat
//                           </li>
//                         </ul>
//                       )}
//                     </li>
//                     </ul>
//         )}
//       </li>

//       <li
//         className="relative"
        
//         onMouseEnter={() => setIsDropdownOpen(true)}
//         onMouseLeave={() => setIsDropdownOpen(false)}
//       >
//         <span className="cursor-pointer hover:text-sky-500 font-medium">
//           Our Work ▾
//         </span>
//         {isDropdownOpen && (
//           <ul className="absolute top-full left-0 mt-2 w-44 bg-white border-gray-200 shadow-lg rounded-md z-50  border-2 ">
//             <li>
//               <Link href="/education" className="block px-4 py-2 hover:bg-gray-100">Education</Link>
//             </li>
//             <li>
//               <Link href="/childrens-home" className="block px-4 py-2 hover:bg-gray-100">Children's Home</Link>
//             </li>
//             <li>
//               <Link href="/rehabilitation" className="block px-4 py-2 hover:bg-gray-100">Rehabilitation</Link>
//             </li>
//           </ul>
//         )}
//       </li>

//       {/* Other nav items */}
//       <li><Link href="/volunteer" className="hover:text-sky-500 font-medium">Volunteer</Link></li>
//       <li><Link href="/blog" className="hover:text-sky-500 font-medium">Blog</Link></li>
//       <li><Link href="/about-us" className="hover:text-sky-500 font-medium">About us</Link></li>
//       <li><Link href="/contact-us" className="hover:text-sky-500 font-medium">Contact Us</Link></li>
//     </ul>
//         </div>
//     );
// };