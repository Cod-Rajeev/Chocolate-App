import React from 'react'

import home from './home.jpg'
import choco from './chocowhite.jpg'
import cake1 from './Cake img/cake1.jpg'
import cake2 from './Cake img/cake2.jpg'
import cake3 from './Cake img/cake3.jpg'
import cake4 from './Cake img/cake4.jpg'
import cake5 from './Cake img/cake5.jpg'

import { NavLink, Route, Routes } from 'react-router-dom'



const Home = () => {
  return (
    <>

<figure class="relative overflow-hidden">
<div class="group relative  overflow-hidden  transition-all duration-500">  
   <div className=' transition-all duration-1000 group-hover:scale-150 '>
   <img className='top-20' src={home} alt="image description"/>
    </div> 
        <div class="absolute -bottom-3/4  group-hover:bottom-10 right-2 left-24 transition-all duration-1000   p-1  ">
               <p class="hover:text-primary-600 text-center font-bold text-2xl transition-all text-amber-950">
        <div className='flex mt-10'>
        <div className='max-w-64 max-h-64 '>
        <img className='max-h-64 rounded-3xl' src={cake2} alt="" />
<div>
   </div>
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64 rounded-3xl' src={cake5} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64 rounded-3xl' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64  rounded-3xl' src={cake5} alt="" />
        </div>
        </div>
        <div className='flex mt-10'>
        <div className='max-w-64 max-h-64 '>
        <img className='max-h-64 rounded-3xl' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64 rounded-3xl' src={cake5} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64 rounded-3xl' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64  rounded-3xl' src={cake5} alt="" />
        </div>
        </div>
               </p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00
               
               </h6>
           </div>
   </div>



 
  <figcaption class="absolute font-bold text-orange-600 top-0 left-24">

  <nav className='flex text-3xl items-center p-1 max-w-full min-w-28  flex-wrap justify-between  px-4 mx-auto'>
        <li className='  text-amber-600 hover:text-yellow-200 font-bold inline-block text-5xl'>
        <NavLink to="/home">Choco</NavLink>
        </li>
        <div className='flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto'>
        <li className='ml-22 hover:text-amber-900 inline-block'>
        <NavLink to="/home">Home</NavLink>
        </li>
        <li className='ml-10 hover:text-amber-900 inline-block'>
        <NavLink to="/brandedchocolate">Brandend+Chocolate</NavLink>
        </li>
        <li className='ml-10 hover:text-amber-900 inline-block'>
        <NavLink to="/chocolate">  Chocolate</NavLink>
        </li>
        <li className='ml-10 hover:text-amber-900 inline-block'>
        <NavLink to="/giftbox">Gift Box</NavLink>
        </li>
        <li className='ml-10 hover:text-amber-900 inline-block'>
        <NavLink to="/newcollection">New Collection</NavLink>
        </li>
        <li className='ml-10 hover:text-amber-900 inline-block'>
        <NavLink to="/page">Page</NavLink>
        </li>
        </div>
    </nav>
    </figcaption>

  
    
  {/* <figcaption class="absolute  text-lg text-white top-24  left-6">
   
   <div className='backdrop-opacity-20 backdrop-invert bg-amber/30 p-2 rounded-3xl  hover:rotate-[-6deg] transition-all duration-500 cursor-pointer'>
    <h1 className='text-7xl text-yellow-200  '>Special Choco </h1>
     <p className='text-7xl text-yellow-200 top-10'>For Special Chocolate </p>
     </div>
  </figcaption> */}
</figure>
      
     

<div class=" mx-auto p-8">
  <details class= "open:bg-white dark:open:bg-slate-900 open:ring-1 open:ring-black/5 dark:open:ring-white/10 open:shadow-lg p-6 rounded-lg" open>
    <summary class="text-3xl leading-6 text-slate-900 dark:text-white  font-semibold select-none">
      Why do they call it Ovaltine?
    </summary>
    <div class="mt-3 text-base font-bold leading-7 text-amber-950 dark:text-slate-400">
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut quaerat qui id officiis a et nostrum voluptatibus totam blanditiis recusandae temporibus quas nemo nesciunt, ipsa tenetur. Et iste itaque maiores hic, molestias ipsum? Omnis facilis, libero incidunt cumque minus ut nostrum, nam corporis distinctio soluta dolore dolores ipsum voluptatum! Atque quae consequuntur voluptates soluta id tenetur voluptate, dolore facere cum optio placeat. Quos, ullam veniam! A itaque repudiandae mollitia ut officiis rerum saepe iste harum voluptatibus accusantium dolorum sit iure, esse impedit voluptatum ipsa, aliquid architecto eaque nemo ab fugiat deleniti est voluptate. Aut repellat quod quibusdam ducimus natus velit totam deleniti, eaque maiores rem, dolore ab accusamus adipisci, cumque numquam quam fuga. Commodi temporibus omnis ipsam officia debitis non reprehenderit cupiditate nostrum ratione. Hic illum esse tempore deleniti.Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati commodi quia nostrum magni? Commodi laboriosam asperiores blanditiis corrupti dignissimos, accusantium a ut laborum praesentium vel eaque, nisi expedita fugiat, dolores cum voluptatum perferendis atque. Magnam cupiditate ab ratione corrupti veritatis, eum quo quaerat quis est harum dolorum, expedita asperiores vitae nesciunt beatae non culpa at fuga deleniti perspiciatis nobis delectus quasi? Itaque, eveniet corporis perspiciatis minus facere amet quaerat dolorum odio dolorem? Eius qui officiis quidem ipsam, dolore culpa consectetur magnam veniam beatae? Vel fugit, nam asperiores saepe voluptates ipsum commodi quae blanditiis explicabo totam odit. Vitae assumenda repellendus modi!</p>
    </div>
  </details>
</div>
        
        <div className='flex items-center p-6 max-h-full max-w-full min-w-28  flex-wrap justify-between  px-4 mx-auto'>
  <figure class="relative flex items-center min-w-28  flex-wrap justify-between max-h-full  px-4  ">
  <div className='flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto max-h-full'>
  <img className=' max-h-screen' src={choco} alt=""/>
  
  <figcaption class="absolute  text-xl   text-black top-0 left-24">
    <h1 className='text-4xl text-amber-950 font-bold '>About</h1>
    <div className='w-10/12 mt-10 h-44 '>
   
    <div className=' bg-red-600 bg-transparent'>
      <p className='mt-14 backdrop-opacity-20 backdrop-invert bg-white/30 p-10 hover:rotate-6 transition-all duration-1000 overflow-hidden'>RRRRRRLorem ipsum, dolor sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, consectetur doloribus repellat ea expedita iure, pariatur laudantium porro, eius asperiores in? Sed incidunt ea perferendis corporis, beatae debitis itaque nulla? elit. Perspiciatis id, neque, culpa amet odit consequuntur cupiditate autem assumenda accusamus, magni doloremque recusandae ad eveniet. Quis, iste. Vitae nam accusamus amet.</p>
    </div>
    <div className='w-7/12 text-orange-400 mt-2'>
           <h2 className='mt-10 backdrop-opacity-20 backdrop-invert bg-white/30 p-4 hover:rotate-6 transition-all duration-1000'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis harum provident sed a itaque pariatur culpa quas quia illum consequatur? Sunt recusandae quasi esse vitae laboriosam similique tempora exercitationem magnam!</h2>
     </div>

    </div>
    </figcaption>
    </div>
    </figure>
    </div>
    
    <div className='ml-4 flex items-center min-w-28  flex-wrap justify-between mx-auto mt-8'>

      <h1 className='text-4xl text-amber-950 font-bold'>Cakes and Sweets</h1>
    <div className='flex mt-10 '>
    <div className='flex flex-wrap items-center justify-between max-w-screen-xl mx-auto '>
        <div className='max-w-72 max-h-80 mt-4 ml-8'>
        <img className='duration-500 hover:scale-150 rounded-xl ' src={cake5} alt="" />
        </div>
        <div className='max-w-72 ml-8 max-h-80 mt-4 '>
        <img className='duration-500 hover:scale-150  rounded-xl' src={cake5} alt="" />
        </div>
        <div className='max-w-72 ml-8 max-h-80 mt-4'>
        <img className='duration-500 hover:scale-150 rounded-xl ' src={cake5} alt="" />
        </div>
        <div className='max-w-72 ml-8 max-h-80 mt-4'>
        <img className='duration-500 hover:scale-150 rounded-xl' src={cake5} alt="" />
        </div>
        </div>
</div>

      <div className='flex ml-7 mt-10 overflow-hidden items-center min-w-28  flex-wrap justify-between mx-auto'>
      <img className='max-h-96 ml-2 max-w-64 duration-500 hover:scale-150  rounded-3xl' src={cake4} alt="" />
      <img className='ml-2 mt-4 max-h-96 duration-500 hover:scale-150 rounded-3xl' src={cake5} alt="" />
    </div>
    </div>


    <div className=' items-center p-4 max-w-full min-w-28  flex-wrap justify-between  px-10 mx-auto'>
      <h1 className='text-4xl mt-20 ml-40 text-amber-950 font-bold'>Best Sellers</h1>
    <div className='flex mt-10 items-center min-w-28  flex-wrap justify-between mx-auto'>
      <div>
      <div class="group relative  overflow-hidden ">  
      <img className='max-h-80 max-w-80 rounded-2xl blur-sm hover:blur-none duration-700 cursor-no-drop' src={cake2} alt="" />
           <div class="absolute -bottom-52 group-hover:bottom-2   left-20  duration-1000 backdrop-opacity-20 backdrop-invert bg-white/30 dark:bg-slate-900 p-4  ">
               <p class="text-center font-bold text-2xl text-amber-950">Special Offer</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div>     
        <h1 className='text-2xl mt-4 ml-4 font-semibold text-amber-950'>XYZ Chocolate</h1>
                <h1 className='text-2xl font-semibold ml-4'>Rs. 300.00</h1>
      </div>

      <div className=''>
      <div class="group relative  overflow-hidden ">  
      <img className='max-h-80 max-w-80 rounded-2xl blur-sm hover:blur-none duration-700 cursor-no-drop' src={cake5} alt="" />
           <div class="absolute -bottom-52 group-hover:bottom-2   left-20  duration-1000 backdrop-opacity-20 backdrop-invert bg-white/30 dark:bg-slate-900 p-4  ">
               <p class="text-center font-bold text-2xl text-amber-950">Special Offer</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div> 
        <h1 className='text-2xl mt-4 ml-4 font-semibold text-amber-950'>XYZ Chocolate</h1>
                <h1 className='text-2xl font-semibold ml-4'>Rs. 300.00</h1>
      </div>
      <div className=' '>
      <div class="group relative  overflow-hidden ">  
      <img className='max-h-80 max-w-80 rounded-2xl blur-sm hover:blur-none duration-700 cursor-no-drop' src={cake2} alt="" />
           <div class="absolute -bottom-52 group-hover:bottom-2   left-20 duration-1000 backdrop-opacity-20 backdrop-invert bg-white/30 dark:bg-slate-900 p-4  ">
               <p class="text-center font-bold text-2xl text-amber-950">Special Offer</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div>
        <h1 className='text-2xl mt-4 ml-4 font-semibold text-amber-950'>XYZ Chocolate</h1>
                <h1 className='text-2xl font-semibold ml-4'>Rs. 300.00</h1>
      </div>
    </div>
    </div>
    

    
      <h1 className='text-4xl text-amber-950 font-bold'>What Makes us Special?</h1>

    <div className='flex mt-10'>
       {/* video */}
      <video src="src/Chocolate App/Home Page/Cake img/Phull Te Khushbo (Official Video) - Satinder Sartaaj _ Neeru Bajwa _ Shayar _ New Punjabi Songs 2024.mp4"></video>
    </div>
    <div className='flex  mt-10'>

    <div class="group relative  overflow-hidden ">  
    <img className='h-96 w-11/12 ' src={cake2} alt="" />
         
           <div class="absolute -bottom-52 group-hover:bottom-2   left-28 group-hover:w-80 duration-1000 backdrop-opacity-20 backdrop-invert bg-white/30 dark:bg-slate-900 p-4  ">
               <p class="text-center font-bold text-2xl text-amber-950">Special Cake</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div>
  
   <div class="group relative  overflow-hidden  transition-all duration-500">  
   <div className=' transition-all duration-500 group-hover:scale-150 '>
    <img className='h-96 w-12/11 ' src={cake5} alt="" />
    </div> 
           <div class="absolute -bottom-52  group-hover:bottom-2 right-2 left-2 transition-all duration-500 backdrop-opacity-20  bg-white/30  p-4  ">
               <p class="hover:text-primary-600 text-center font-bold text-2xl transition-all text-amber-950">Special Cake</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div>
 
   {/* kldkl */}
{/* 
   <div class="h-screen flex justify-center items-center">

<div class="p-1">
         <div class="group relative block overflow-hidden rounded-md transition-all duration-500">
                         <a href="#" class="lightbox transition-all duration-500 group-hover:scale-105 tobii-zoom" title="">
                             <img src={cake1}/>
                         </a>
                         <div class="absolute -bottom-52 group-hover:bottom-2 right-2 left-2 transition-all duration-500 bg-white dark:bg-slate-900 p-4 rounded shadow dark:shadow-gray-700">
                             <a href="#" class="hover:text-primary-600 text-lg transition duration-500 font-medium">Hotel Hilton</a>
                             <h6 class="text-slate-400">New Hotel</h6>
                         </div>
                     </div>
                 </div>

</div> */}

   {/* kldsjf;lskdfks */}

    </div>
    <div className='  bg-transparent'>
      <p className='mt-9 backdrop-opacity-20 text-lg backdrop-invert bg-white/30 p-10'>Lorem ipsum, dolor sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, consectetur doloribus repellat ea expedita iure, pariatur laudantium porro, eius asperiores in? Sed incidunt ea perferendis corporis, beatae debitis itaque nulla? elit. Perspiciatis id, neque, culpa amet odit consequuntur cupiditate autem assumenda accusamus, magni doloremque recusandae ad eveniet. Quis, iste. Vitae nam accusamus amet.</p>
    </div>
    <div className='w-7/12 text-amber-900 mt-2 '>
           <h2 className='mt-10 backdrop-opacity-20 backdrop-invert bg-white/30 p-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis harum provident sed a itaque pariatur culpa quas quia illum consequatur? Sunt recusandae quasi esse vitae laboriosam similique tempora exercitationem magnam!</h2>
     </div>
      <button className='bg-amber-950 text-white hover:bg-amber-700 rounded-xl mt-20 text-2xl p-5'>Readmore</button>

      <div >
        <h1 className='text-4xl text-amber-950 font-bold mt-20'>Client Testimonials</h1>
      
      <div className='flex items-center p-6 max-w-full flex-wrap justify-between mx-auto'>
        <div className='flex mt-20 mx-auto max-w-screen-xl'>
          <div className='flex flex-wrap justify-between mx-auto gap-6'>
        <div className=' card max-w-80 max-h-96 backdrop-opacity-20 backdrop-invert bg-white/30 p-4 hover:bg-slate-400 duration-1000 cursor-pointer items-center'>
          <img className='w-20 mt-1  rounded-full ' src={cake5} alt="" />
          <p className='text-center text-black tracking-wide leading-7 text-xl mt-10'>Vestibulum at suscipit leo, nec dapibus risus. Donec quis interdum tellus. Aliquam fringilla metus risus.</p>
          <p className='text-amber-950 font-bold mt-7 text-center'>Jay Dixon</p>
          <p className='text-center text-black'>Jay Dixon</p>
        </div>
        <div className=' card max-w-80 max-h-96 backdrop-opacity-20 backdrop-invert bg-white/30 p-4 hover:bg-slate-400 duration-1000 cursor-pointer'>
        <img className='w-20 mt-1  rounded-full' src={cake5} alt="" />
          <p className='text-center text-black tracking-wide leading-7 text-xl mt-10'>Vestibulum at suscipit leo, nec dapibus risus. Donec quis interdum tellus. Aliquam fringilla metus risus.</p>
          <p className='text-amber-950 font-bold mt-7 text-center'>Jay Dixon</p>
          <p className='text-center text-black'>Jay Dixon</p>
        </div>
        <div className=' card max-w-80 max-h-96 backdrop-opacity-20 backdrop-invert bg-white/30 p-4 hover:bg-slate-400 duration-1000 cursor-pointer'>
        <img className='w-20 mt-1 rounded-full' src={cake5} alt="" />
          <p className='text-center text-black tracking-wide leading-7 text-xl mt-10'>Vestibulum at suscipit leo, nec dapibus risus. Donec quis interdum tellus. Aliquam fringilla metus risus.</p>
          <p className='text-amber-950 font-bold mt-7 text-center'>Jay Dixon</p>
          <p className='text-center text-black'>Jay Dixon</p>
        </div>
        </div>
        </div>
      </div>
      </div>

      <div>
        <h1 className='text-4xl text-amber-950 font-bold mt-20 '>Our Special Gallery</h1>
       
       <div className='flex mt-16'>
        <div className='max-w-64 max-h-64 '>
        <div class="group relative  overflow-hidden ">  
        <img className='max-h-64' src={cake5} alt="" />
           <div class="absolute -bottom-52 group-hover:bottom-2   left-10 group-hover:w-48 duration-1000 backdrop-opacity-20 backdrop-invert bg-white/30 dark:bg-slate-900 p-1  ">
               <p class="text-center font-bold text-2xl text-amber-950">Special Offer</p>
               <h6 class=" text-center font-bold text-xl text-black">Rs.. 299.00</h6>
           </div>
   </div> 
        
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>

        <img className='max-h-64' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64' src={cake5} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64' src={cake2} alt="" />
        </div>
        </div>
         
       <div className='flex mt-10'>
        <div className='max-w-64 max-h-64 '>
        <img className='max-h-64' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64' src={cake5} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64' src={cake2} alt="" />
        </div>
        <div className='max-w-64 max-h-64 ml-10 '>
        <img className='max-h-64 ' src={cake5} alt="" />
        </div>
        </div>
      </div>



    
    </>
  )
}

export default Home