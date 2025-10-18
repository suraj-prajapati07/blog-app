import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spineer from '../components/Spinner';
import BlogDetails from './BlogDetails';
import { useLocation } from 'react-router-dom';

function Blogs() {
  //3.consume data....
  const{loading, posts} = useContext(AppContext);
  const height = posts.length <= 2 ? ('100vh') : ('full');
  const location = useLocation();


  return (
    <div className={ location.pathname === '/'?
      (`py-8 h-${height} w-11/12 max-w-[670px] my-16 flex flex-col gap-y-3 items-center`) :
      (`py-8 h-${height} w-11/12 max-w-[670px] mb-16 flex flex-col gap-y-3 items-center`)
    }>
      {
        loading? 
        (<div className="w-screen h-[calc(100vh-3.5rem)] flex justify-center items-center">
          <Spineer/>
        </div>) : 
        (
          posts.length === 0?
          (<div className='my-auto'>
            <p className='text-3xl'>No Post Found</p>
          </div>) :
          (posts.map((post)=>{
              return <BlogDetails key={post.id} post={post}/>
          }))

        ) 
      }
    </div>
  )
}

export default Blogs