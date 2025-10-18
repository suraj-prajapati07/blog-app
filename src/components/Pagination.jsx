import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Pagination() {
  const {page,totalPages,pageChanger, posts} = useContext(AppContext);

  return (
    posts.length > 0 && (
      <div className='fixed bottom-0 w-full py-4 bg-white border-t-2 flex justify-center'>
        <div className='w-11/12 max-w-[630px] flex items-center justify-between'>
          <div className='flex gap-x-2'>
              {
                page > 1 &&
                <button 
                  className='rounded-md border px-3 py-1'
                  onClick={() => pageChanger(page - 1)}
                >
                  Previous
                </button>
              }
              {
                page < totalPages &&
                <button 
                  className='rounded-md border px-3 py-1'
                  onClick={() => pageChanger(page + 1)}
                >
                  next
                </button>
              }
          </div>

          <p className='font-bold text-sm'>
            Page {page} of {totalPages}
          </p>
        </div> 
      </div>
    )
  )
}

export default Pagination