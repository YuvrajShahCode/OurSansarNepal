 'use client';
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import { FaHandHoldingHeart } from "react-icons/fa";



export default function Navbar(){
   
    return(
        // //* Logo //
        <div>
        <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-200 ">
          <Link href="/" className="flex items-center text-5xl font-light text-sky-500">
    <span className="font-bold">Our</span>
    <span className="font-bold">Sansar</span>
    <span className="font-bold">Nepal</span>
            <img src="Logo.png" alt="Logo" width={100} height={100} className="ml-2 " href="/" ></img>
             </Link>   
             <div className="bg-red-400   flex rounded-full text-white text-3xl font-serifx font-bold">
                <a href="" className="flex">
                <FaHandHoldingHeart />Donate Now </a>
             </div>
        </nav>
    </div>
    );
};