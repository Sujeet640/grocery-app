import React from 'react'
import Header from "../Common/Header";
import Banner from './Banner';
import Category from './Category';
import Footer from '../Common/Footer';
import BestSeller from './BestSeller';


export default function Farmers() {
  return (
    <>
        <Header/>
        <Banner/>
        <Category/>
        <BestSeller/>
       

        <section className='lg:py-[120px] p-[20px] w-full '> 
          <div className='max-w-[1320px] mx-auto flex flex-col items-center justify-center text-center'>
            <h1 className='lg:text-[40px] text-[25px] font-semibold text-gray-600 '>Never Miss a Deal!</h1>
            <p className='lg:text-[18px] text-gray-500 mt-2'>Subscribe to get the latest offers, new arrivals, and exclusive discounts</p>
            <div className='lg:relative w-full mt-[30px] '>
              <input type="text" className=' border-2 py-3 px-4 text-[18px] lg:w-[600px] border-gray-200 outline-none text-gray-500 rounded-[5px] ' placeholder='Enter your email id' />
              <button className= 'lg:absolute lg:right-[17rem] mt-[20px] lg:mt-0 bg-green-600 py-3.5 px-8 text-[18px] text-white '>Subscribe</button>
            </div>
          </div>  
        </section>

        <Footer/>
    </>
  )
}
