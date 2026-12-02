import React from 'react';
import { SearchNormal1 } from 'iconsax-reactjs';
import {ActiveLink} from '../navbar/navbar';
import { useState ,useEffect } from 'react';
import postsfile from '../../data/posts.json'
import Posts from '../posts/posts';
export default function Blog() {
   
     const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];
     const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const allPosts = postsfile.posts || [];
      
      

      // search 
      const [searchQuery, setSearchQuery] = useState("");

      const categoryPosts = selectedCategory === categories[0] ? allPosts
       : allPosts.filter((post) => post.category === selectedCategory);
       const filteredPosts = categoryPosts.filter((post) =>
        post.title?.toLowerCase().includes(searchQuery.trim().toLowerCase())
      );
      //pagination
      const [currentpage,setCurrentPage]=useState(1);
      const numofpages=6;
      const totalPages = Math.ceil(filteredPosts.length / numofpages);
      const firstpage=Math.min(currentpage,totalPages);
      const startIndex = (firstpage - 1 ) * numofpages;
      const updatedposts= filteredPosts.slice(startIndex, startIndex+numofpages);  
      
       useEffect(() => {
              // console.log("التصنيف المختار:", selectedCategory);
              // console.log("عدد المقالات الناتجة:", filteredPosts.length);
              // console.log("المقالات:", filteredPosts);
              
          }, [selectedCategory, searchQuery, filteredPosts]);
  return (
    <div className ="">
      <title>عدسة-المدونة</title>
      <main className=" font-family-main  flex flex-col min-h-screen pt-24 pb-12 bg-black bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] ">
        <div className="text-center pt-5 max-w-4xl mx-auto px-4">
          <span className="text-amber-500 border p-2 bg-main-color bg-yellow-200 rounded-4xl border-amber-500 px-8">
            . مدونتنا
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl py-5 font-bold text-white mb-6 leading-tight tracking-tight">
            استكشف
            <span className="gradient-text text-amber-600"> مقالاتنا </span>
            <br />
          </h1>
          <p className=" text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
         {/* search input   categories */}
        <div className="w-full max-w-7xl mx-auto px-4 mt-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="w-full md:w-72 flex  items-center gap-3 px-4 py-2 rounded-2xl
           bg-neutral-900/90 border border-neutral-800 focus-within:border-amber-500/60 transition">
            <input  placeholder="ابحث في المقالات..." type='text'
               value={searchQuery}
               onChange={(e) => {setSearchQuery(e.target.value)
                setCurrentPage(1);}
               }
               className="input-dark w-full px-5 py-1 text-white  pr-12 bg-transparent outline-none "/>
            <SearchNormal1 size="18" color="#9ca3af" className="shrink-0" />   
          </div>
          {/* links for categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {setSelectedCategory(category);
                  setCurrentPage(1);}
                }
                className={`${ActiveLink({ isActive: selectedCategory === category })} bg-gray-900 border cursor-pointer px-3 border-mist-500 `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className='pt-10 grid grid-cols-1 md:grid-cols-3 gap-5 container mx-auto max-w-7xl  rounded-4xl my-5'>
              {updatedposts.map(function(e){return <Posts key={e.id} post={e} />})}
       </div>
            {filteredPosts.length > numofpages && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button type="button" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentpage === 1}
                  className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-amber-500 transition"
                >
                  السابق
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold border cursor-pointer transition ${
                      currentpage === page
                        ? "bg-amber-600 border-amber-500 text-white"
                        : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-amber-500"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentpage === totalPages}
                  className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-amber-500 transition">
                  التالي
                </button>
              </div>
              )}
      </main>    
    </div>
  );
}