import React from 'react'
import { Link,NavLink } from 'react-router'

export function  ActiveLink({isActive}){
                if(isActive){
                    return  'block py-2 px-2 text-white  rounded-full bg-gradient-to-r from-orange-500 to-amber-500'
                }
                else{
                   return 'block py-2 px-2 text-gray-300  hover:text-white rounded-full transition';
                }
             }
export default function Navbar() {
  
  return (<>
  <nav className="bg-stone-900 fixed w-full z-20 top-0 inset-s-0 border-b border-default">
     <div className="max-w-7xl flex flex-wrap   mx-auto p-4">
        <a href="#" className="flex items-center gap-3 py-1 ">
              <img src="src/assets/images/logo-GdqARQRt.png" className="h-11 w-11 md:w-12 rounded-xl object-cover shadow-amber-500/20" alt="Flowbite Logo" />
          <div className='flex flex-col text-right'>
            <span className=" text-base text-white font-semibold ">عدسة</span>
          <p className='text-amber-400'>عالم التصوير الفوتوجرافى</p>
          </div>
        </a>
        <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
        </button>
        <div className="hidden w-full md:flex md:flex-1 md:justify-center md:w-auto  " id="navbar-default">
          <ul className="font-medium flex  flex-col   md:flex-row items-center gap-2 p-1.5 mt-4  md:mt-0 rounded-full border border-neutral-700  bg-neutral-900 ">
            <li>
              
              <NavLink to="/home" className={ActiveLink} aria-current="page">الرئيسيه</NavLink>
            </li>
            <li>
              <NavLink to="/Blog" className={ActiveLink}>المدونة</NavLink>
            </li>
            
            <li>
              <NavLink to="about" className={ActiveLink}>من نحن</NavLink>
            </li>
          </ul>
        </div>
        <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              className="p-2.5 text-gray-400 hover:text-white hover:bg-neutral-800 rounded-full transition"
              aria-label="بحث"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

          <button
            type="button"
            className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold px-6 py-2.5 text-sm shadow-lg shadow-orange-500/20 transition cursor-pointer"
          >
            ابدأ القراءة
          </button>
        </div>
     </div>
  </nav>
  
  </>
  )
}
