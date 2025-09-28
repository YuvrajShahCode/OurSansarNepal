// /components/Footer.jsx
import Image from "next/image";
import Link from "next/link";

export default function Footer({ siteName = "Our Sansar Nepal" }) {
  return (
    <footer className="bg-sky-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start gap-10">
          {/* Brand */}
          <div className="flex-shrink-0 w-full md:w-64 text-center md:text-left">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-4">
              {/* Use /Logo.png from public/ — Next.js Image requires width/height */}
              <Image src="/Logo.png" alt={`${siteName} logo`} width={72} height={72} className="rounded-full" />
              <span className="text-2xl font-semibold">{siteName}</span>
            </Link>
            <p className="mt-3 text-sm text-sky-100/90">
              Air plant banjo lyft occupy retro adaptogen indego
            </p>
          </div>

          {/* Link groups */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Products", "Company", "Resources", "Support"].map((title, idx) => (
              <div key={idx}>
                <h3 className="text-sm font-medium tracking-widest text-sky-100/90 mb-3">{title.toUpperCase()}</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="#" className="text-sky-50 hover:text-white text-sm">First Link</Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sky-50 hover:text-white text-sm">Second Link</Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sky-50 hover:text-white text-sm">Third Link</Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sky-50 hover:text-white text-sm">Fourth Link</Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-sky-900/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-sky-100/80 text-center sm:text-left">© {new Date().getFullYear()} {siteName} -
          <a
              href="https://www.instagram.com/er_yuvrajshah/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-100/80 hover:text-white text-sm"
              aria-label="Follow on Instagram"
            >
              @YuvrajShah
            </a>
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/er_yuvrajshah/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-100/80 hover:text-white text-sm"
              aria-label="Follow on Instagram"
            >
              @YuvrajShah
            </a>
            {/* Example social icons (replace with actual icons/components) */}
            <Link href="#" className="text-sky-100/80 hover:text-white text-sm">Privacy</Link>
            <Link href="#" className="text-sky-100/80 hover:text-white text-sm">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}





// import next from "next";

// export default function Footer(){
//     return(
//         <div>
//             <footer className="text-gray-600 body-font bg-blue-300 py-4 mx-6 ">
//   <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col" bis_skin_checked="1">
//     <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left" bis_skin_checked="1">
//       <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
//         <img src="Logo.png" className="w-24 h-24 rounded-full"></img>
//         <span className="ml-3 text-xl">Our Sansar Nepal</span>
//       </a>
//       <p className="mt-2 text-sm text-white">Air plant banjo lyft occupy retro adaptogen indego</p>
//     </div>
//     <div className="flex-grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 md:text-left text-center" bis_skin_checked="1">
//       <div className="lg:w-1/4 md:w-1/2 w-full px-4" bis_skin_checked="1">
//         <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CATEGORIES</h2>
//         <nav className="list-none mb-10">
//           <li>
//             <a className="text-white hover:text-black">First Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Second Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Third Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Fourth Link</a>
//           </li>
//         </nav>
//       </div>
//       <div className="lg:w-1/4 md:w-1/2 w-full px-4" bis_skin_checked="1">
//         <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CATEGORIES</h2>
//         <nav className="list-none mb-10">
//           <li>
//             <a className="text-white hover:text-black">First Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Second Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Third Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Fourth Link</a>
//           </li>
//         </nav>
//       </div>
//       <div className="lg:w-1/4 md:w-1/2 w-full px-4" bis_skin_checked="1">
//         <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CATEGORIES</h2>
//         <nav className="list-none mb-10">
//           <li>
//             <a className="text-white hover:text-black">First Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Second Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Third Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Fourth Link</a>
//           </li>
//         </nav>
//       </div>
//       <div className="lg:w-1/4 md:w-1/2 w-full px-4" bis_skin_checked="1">
//         <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CATEGORIES</h2>
//         <nav className="list-none mb-10">
//           <li>
//             <a className="text-white hover:text-black">First Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Second Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Third Link</a>
//           </li>
//           <li>
//             <a className="text-white hover:text-black">Fourth Link</a>
//           </li>
//         </nav>
//       </div>
//     </div>
//   </div>
//   <div className="bg-gray-100" bis_skin_checked="1">
//     <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row" bis_skin_checked="1">
//       <p className="text-gray-500 text-sm text-center sm:text-left">© 2025 OurSansarNepal —
//         <a href="https://www.instagram.com/er_yuvrajshah/" rel="noopener noreferrer" className="text-gray-600 ml-1" target="_blank">@YuvrajShah</a>
//       </p>
//     </div>
//   </div>
// </footer>
//         </div>
//     );
// };