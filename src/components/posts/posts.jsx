 import React from 'react'

export default function Posts({post}) {
    if(!post) return null;
  const { title, date, image, readTime, excerpt, category, author } = post;
   return (
            <div dir="rtl" className="bg-[#18181b] border border-zinc-800 rounded-3xl overflow-hidden text-right flex flex-col justify-between transition-all duration-300 hover:border-zinc-700 group">
                <div className='bg-gray-600  relative h-56 w-full overflow-hidden'>
                    <img src={image} className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'/>
                        {category && (
                    <span className="absolute top-4 right-4 bg-black/75 backdrop-blur-sm text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                        {category}
                    </span>)}
                  
                  </div>          
                     {/* text part */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                        {/* مدة القراءة والتاريخ */}
                        <div className="flex items-center gap-2 text-zinc-400 text-xs mb-3">
                            <span className="flex items-center gap-1">
                            {/* أيقونة الساعة */}
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {readTime}
                            </span>
                            <span>•</span>
                            <span>{date}</span>
                        </div>

                        {/* عنوان المقال */}
                        <h2 className="text-white text-xl font-bold mb-3 leading-snug group-hover:text-orange-500 transition-colors">
                            {title}
                        </h2>

                        {/* الوصف المختصر */}
                        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2 mb-6"> {excerpt}</p>
                        
                        </div>

                    
                    </div>
                    {/* بيانات الكاتب */}
                    <div className="pt border-t  border-zinc-800/80 flex items-center justify-between">
                    
                        <div className="flex items-center gap-3">
                            {author?.avatar && (
                            <img src={author.avatar} alt={author.name} className="w-10 h-10 rounded-full object-cover border border-zinc-700"/>)}
                            <div>
                                <h4 className="text-white text-sm font-semibold"> {author?.name || "اسم الكاتب"}</h4>
                                <p className="text-zinc-500 text-xs">
                                    {author?.role || "مصور محترف"}
                                </p>
                            </div>
                        </div>

                    {/* زر السهم الدائري */}
                        <button className="w-9 h-9  rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center transition-colors group-hover:bg-orange-500 group-hover:text-white">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                    </div>
                
             </div>
        )
}      
