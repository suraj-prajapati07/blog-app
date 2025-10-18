import React from 'react'

function Header() {

  return (
    <div className='shadow-lg w-full fixed top-0 py-4 flex items-center bg-white'>
      <header className='mx-auto'>
        <h1 className='uppercase text-center text-2xl  md:text-3xl font-bold tracking-wider '>
          Blogs App
        </h1>
      </header>
    </div>
  )
}

export default Header