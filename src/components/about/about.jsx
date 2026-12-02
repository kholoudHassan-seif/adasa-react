import React from 'react'
import {Surface,Separator} from '@heroui/react'
import { People,Firstline,PenAdd,Book1 } from 'iconsax-reactjs'
export default function About() {
  return (
    <>
        <title>عدسة-من نحن</title>
      <main class=" font-family-main  flex items-center justify-center min-h-screen pt-24 bg-black bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:70px_70px] ">
       <div class="text-center pt-5 max-w-4xl mx-auto ">
        <span className="text-amber-500 border p-2 bg-main-color  rounded-4xl border-amber-500 " >من نحن</span>
       <h1 class="text-5xl md:text-6xl lg:text-7xl py-5 font-bold text-white mb-6 leading-tight tracking-tight">مهمتنا هي  
        <span class="gradient-text text-amber-600">   الإعلام والإلهام  </span>
        <br/> 
        </h1>
        <p class="text-xl md:text-2xl text-neutral-400  mb-10 max-w-4xl mx-auto leading-relaxed" >مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية 
            مهاراتهم من خلال محتوى عالي الجودة.
        </p>

                {/* cards */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl items-center justify-center" >
                <div className="flex flex-col gap-1.5 bg-stone-900 rounded-3xl border border-stone-800 items-center px-6 w-full justify-center text-center">
                    <Surface className="flex min-full  flex-col gap-3 rounded-3xl p-6" variant="default">
                    <People size="32" className='mx-auto' color="#ff8a65"/>
                    <h2 className="text-3xl font-bold text-amber-600 mb-1">+2مليون</h2>
                    
                    <p className="text-sm  text-white">قارئ شهرياً</p>
                    </Surface>
                </div>

                <div className="flex flex-col gap-1.5 bg-stone-900 rounded-3xl border border-stone-800 items-center px-6 w-full justify-center text-center">
                    <Surface className="flex min-full  flex-col gap-3 rounded-3xl p-6" variant="default">
                    <Firstline size="32" className='mx-auto' color="#ff8a65"/>
                    <h2 className="text-3xl font-bold text-amber-600 mb-1">+500</h2>
                    
                    <p className="text-sm  text-white">مقالة منشورة</p>
                    </Surface>
                </div>
           
                <div className="flex flex-col gap-1.5 bg-stone-900 rounded-3xl border border-stone-800 items-center px-6 w-full justify-center text-center">
                    <Surface className="flex min-full  flex-col gap-3 rounded-3xl p-6" variant="default">
                    <PenAdd size="32" className='mx-auto' color="#ff8a65"/>
                    <h2 className="text-3xl font-bold text-amber-600 mb-1">+50</h2>
                    
                    <p className="text-sm  text-white">كاتب خبير</p>
                    </Surface>
                </div>
           
            <div className="flex flex-col gap-1.5 bg-stone-900 rounded-3xl border border-stone-800 items-center px-6 w-full justify-center text-center">
                <Surface className="flex min-full  flex-col gap-3 rounded-3xl p-6" variant="default">
                <Book1 size="32" className='mx-auto' color="#ff8a65"/>               
                <h2 className="text-3xl font-bold text-amber-600 mb-1">+15</h2>
                                
                <p className="text-sm  text-white">تصنيف</p>
                </Surface>
            </div>
            

            
         </div>
       </div>
        
       </main>
       
    </>
  )
}
