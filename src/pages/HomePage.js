import React, { useContext } from 'react'
import Header from '../components/Header'
import Blogs from '../components/Blogs'
import Pagination from '../components/Pagination'
import { AppContext } from '../context/AppContext'

function HomePage() {
  const {theme} = useContext(AppContext);

  return (
    <div className='w-full h-full flex flex-col items-center overflow-hidden'>
      <Header/>
      
      <Blogs/>

      <Pagination/>
    </div>
  )
}

export default HomePage