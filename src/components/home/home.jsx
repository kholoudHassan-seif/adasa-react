import React from 'react'

export default function Home() {
  console.log("Home");
  return (
    <>
      <title>عدسة-الرئيسيه</title>
      <main className=" font-family-main  flex items-center justify-center min-h-screen pt-24 bg-black bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:70px_70px] ">
       <div className="text-center pt-5 max-w-4xl mx-auto ">
        <span className="text-white border p-2 bg-main-color  rounded-4xl border-amber-500 " >مرحباً بك في عدسة</span>
       <h1 className="text-5xl md:text-6xl lg:text-7xl py-5 font-bold text-white mb-6 leading-tight tracking-tight">اكتشف  
        <span className="gradient-text text-amber-600">   فن  </span>
        <br/>
                  التصوير الفوتوغرافي
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed" >انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
       </div>
       
       </main>
    </>
    
  )
}
