import React from 'react'
import {Button} from '@heroui/react'
import {CirclesWithBar} from 'react-loader-spinner';
import { NavLink } from 'react-router';

export default function Notfound() {
    console.log("noooooo")
  return (
      <main className=" font-family-main  flex flex-col items-center justify-center min-h-screen pt-15 bg-black bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:70px_70px] ">
        <h1 className="text-[140px] md:text-[180px] font-black  bg-clip-text text-main-color leading-none select-none" >404</h1>
        <CirclesWithBar
            height="100"
            width="100"
            color="#f97316"
            outerCircleColor="#f97316"
            innerCircleColor="#f97316"
            barColor="#f97316"
            ariaLabel="circles-with-bar-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}/>
        <h3 className='text-3xl text-white pt-4 font-bold'>عفواً! الصفحة غير موجودة</h3>
        <p className=' text-2xl text-white pt-4  '>الصفحة التي تبحث عنها غير موجودة أو تم نقلها.دعنا نعيدك إلى المسار الصحيح.</p>    
        {/* two buttons */}
        <div className='pt-4 flex gap-3 pt-15'>
            <NavLink to="/home"
            type="button"
            className="rounded-full  bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white 
            font-semibold px-10 py-5 text-2xl shadow-lg shadow-orange-500/20 transition cursor-pointer">
                    الذهاب للصفحه الرئيسية
          </NavLink>

           <NavLink to="/blog"
            type="button"
            className="rounded-full bg-transparent border border-amber-600 text-white 
            font-semibold px-10 py-5 text-2xl shadow-lg shadow-orange-500/20 transition cursor-pointer">
                تصفح المقالات
          </NavLink>
        </div>

    </main>
  )
}
