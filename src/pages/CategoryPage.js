import React from 'react'
import Header from '../components/Header'
import { useLocation, useNavigate } from 'react-router-dom';
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';

function CategoryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const category = location.pathname.split('/').at(-1);
  return (
    <div className='w-full h-full flex flex-col items-center'>
      <Header/>

      <div className='w-10/12  max-w-[670px] pt-8 flex items-center gap-x-7 mt-16'>
        <button className='rounded-md border px-4 py-1 hover:border-black transition-all duration-200'
        onClick={()=> navigate(-1)}>
          Back
        </button> 
        <h2 className='font-bold text-2xl'>Blogs on <span className='text-blue-700 underline'>{category}</span></h2>
      </div>

      <Blogs/>

      <Pagination/>
    </div>
  )
}

export default CategoryPage