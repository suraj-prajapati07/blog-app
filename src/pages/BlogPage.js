//After clicking on Title ->(Usse Related Blogs)...
import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { baseUrl } from '../baseUrl';
import Header from '../components/Header';
import Spinner from '../components/Spinner';
import BlogDetails from '../components/BlogDetails';
//new URL for related blogs.......
const newBaseURL = "https://codehelp-apis.vercel.app/api/";

function BlogPage() {
  //Show blog data and blog se related data
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  const {loading, setLoading, theme} = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const blogId = location.pathname.split('/').at(-1);

  useEffect(()=>{
    async function fetchRelatedBlogs(){
      setLoading(true);
      let url = `${newBaseURL}get-blog?blogId=${blogId}`;
      try{
        const res = await fetch(url);
        const data = await res.json();
        setBlog(data.blog);
        setRelatedBlogs(data.relatedBlogs);
      } 
      catch (error){
        setBlog(null);
        setRelatedBlogs([]);
      }
      setLoading(false);
    }

    //call
    if(blogId){
      fetchRelatedBlogs();
    }
  },[location.pathname]);

  return (
    <div className={`w-full h-full flex flex-col items-center`}>
      <Header/>

      <div className='w-10/12 max-w-[670px] pt-8 flex items-center gap-x-7 mt-16'>
        <button 
          className='rounded-md border px-4 py-1 hover:border-black transition-all duration-200'
          onClick={()=> navigate(-1)}
        >
          Back
        </button>
      </div>

      <div className='w-10/12 max-w-[670px] pt-8 flex items-center gap-x-7 mb-2'>
        {
          loading ? 
        (<div className="w-screen h-[calc(100vh-3.5rem)] flex justify-center items-center">
          <Spinner/>
        </div>) :
        blog? (
          <div >
            <BlogDetails post={blog}/>
            <h2 className='text-2xl font-bold mt-8 mb-4'>
              Realated Blogs
            </h2>
            <div className='flex flex-col gap-y-3'>
              {
                relatedBlogs.map((post)=>{
                  return (<div key={post.id}>
                    <BlogDetails post={post} />
                  </div>)
                })
              }
            </div>
          </div>
        ) :
        (<div className='mt-16 pt-8'>
          <p className='text-3xl'>No Blog Found</p>
        </div>)
        }
      </div>
    </div>
  )
}

export default BlogPage