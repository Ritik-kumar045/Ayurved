import React from 'react';
import { Phone, ShoppingCart, User, MessageCircle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div>
      {/* Top Bar */}
      <div className="bg-gray-700 w-full h-14 text-white py-2 ">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center text-center px-45 gap-2 ">
            <span className="w-[358px] h-[28px] text-[20px] absolute -right-60 left-136 top-4 font-medium leading-[140%] text-center inline-block">
                 Your first 5 minutes instant call is free.
                          </span>
            </div>
          <button className="bg-green-800 w-80 h-11 px-4 rounded-md text-sm transition-colors flex items-center justify-center gap-2 text-white">
               <Phone className="w-4 h-4" />
               <span className="font-bold text-[16px] leading-none tracking-normal capitalize font-dm">
                     Try Instant Free Call Now
               </span>
         </button>

        </div>
      </div>

      {/* Contact Bar */}
      <header className="bg-orange-50 shadow-sm sticky top-0 z-50  h-36">
      <div className=" py-2 px-4 ">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center  text-gray-600 text-sm w-46 h-8 top-8 left-5 opacity-100 gap-1 absolute">
            <Phone className="w-6 h-6" />
            <span className="inline-block w-36 h-7">+91 9826352321</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
           <img src="/amrutitle.png" alt="logo"
                   className="absolute top-4 left-10 sm:left-32 md:left-[400px] lg:left-[587px] w-[180px] sm:w-[220px] md:w-[267px] h-10"/>
       
            <nav className="hidden md:flex absolute w-[688px] h-[28px] top-[99px] left-[376px] opacity-100 gap-10 items-center">
              <Link to="/" className="text-gray-700 w-14 h-7 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors">Home</Link>
              <Link to="/doctors" className="text-gray-700 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors ">Find Doctors</Link>
              <Link to="/lab-tests" className="text-gray-700 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors ">Lab Tests</Link>
              <Link to="/" className="text-gray-700 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors">Shop</Link>
              <Link to="/forum" className="text-gray-700 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors">Forum</Link>
              <Link to="/about" className="text-gray-700 hover:text-green-600 font-semibold text-[20px] leading-[140%] tracking-normal capitalize transition-colors">About Us</Link>
            </nav>

            <div className="flex items-center space-x-4 w-[256px] h-[50px] top-[85px] left-[1111px] opacity-100 absolute"
>
              <div className="relative w-9 h-9 rounded-full bg-gray-200">
                <img src="/Frame 1171275545.png" alt="Cart"
                   className="w-9 h-9 p-[6px] rounded-full cursor-pointer hover:scale-105 transition-transform"/>
                   <span className="absolute -top-3 -right-3 bg-green-700 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">2</span>
              </div>
              <div className="relative w-9 h-9 rounded-full bg-gray-200">
                <img src="/Frame 1000007496.png" alt="Cart"
                   className="w-9 h-9 p-[6px] rounded-full cursor-pointer hover:scale-105 transition-transform"/>
                <span className="absolute -top-3 -right-3 bg-orange-400 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">1</span>
              </div>
              <div className="relative w-9 h-9 rounded-full bg-gray-200">
                <img src="/Untitled-1 [Recovered]-04 2.png" alt="Cart"
                   className="w-9 h-9 p-[6px] rounded-full cursor-pointer hover:scale-105 transition-transform"/>
                   <span className="absolute -top-3 -right-3 bg-green-700 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">2</span>
              </div>
              <div className="relative w-9 h-9 rounded-full bg-gray-200">
                <img src="/Frame 1171275662.png" alt="Cart"
                   className="w-9 h-9 p-[6px] rounded-full cursor-pointer hover:scale-105 transition-transform"/>
                   <span className="absolute -top-3 -right-3 bg-green-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;