import React from 'react';
import logo from "../../assets/logo.png"
import { IoIosArrowRoundForward } from "react-icons/io";

const Navbar = () => {
    return (
       <div className='bg-web-black0'>

         <div className='container flex justify-between items-center text-white py-5'>
            <img src={logo} alt="" />

            <ul className='flex gap-5 items-center'>
                <li>Home</li>
                <li>Promotion</li>
                <li>Module</li>
                <li>Project</li>
                <li>Roadmap</li>
            </ul>

            <button className='bg-linear-to-r from-[#4E95FF] to-[#7F5CFF] flex gap-2 items-center px-5 py-2 rounded-lg'>Get Enroll <IoIosArrowRoundForward/> </button>
        </div>


       </div>
    );
};

export default Navbar;